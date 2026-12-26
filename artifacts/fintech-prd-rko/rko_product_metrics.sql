-- ============================================================================
-- RKO SME Digital Onboarding — Product Analytics SQL Pack
-- Контекст: синтетическая аналитическая схема («Банк N», PostgreSQL / ClickHouse ANSI SQL)
-- Таблицы DWH:
--   rko_applications (app_id, client_hash_id, inn_hash, channel, tariff_code,
--                     status, kyc_decision, created_at, reserved_at, signed_at, activated_d14_at)
--   rko_events       (event_id, app_id, event_name, event_ts, payload_json)
--   rko_transactions (tx_id, account_id, app_id, tx_type, amount_rub, fee_rub, tx_ts)
--   rko_tariff_billing (billing_id, app_id, tariff_code, billing_month, monthly_fee_rub,
--                       tx_fee_rub, interchange_rub, var_cost_rub)
-- ============================================================================

-- ----------------------------------------------------------------------------
-- QUERY 1: Сквозная воронка цифрового онбординга РКО по тарифам и каналам
-- Назначение: ежедневный мониторинг конверсии шаг-к-шагу и E2E-активации D14
-- ----------------------------------------------------------------------------
WITH funnel_by_app AS (
    SELECT
        tariff_code,
        channel,
        COUNT(DISTINCT app_id)                                                       AS apps_submitted,
        COUNT(DISTINCT CASE WHEN kyc_decision = 'PASS' THEN app_id END)              AS kyc_passed,
        COUNT(DISTINCT CASE WHEN reserved_at IS NOT NULL THEN app_id END)            AS accounts_reserved,
        COUNT(DISTINCT CASE WHEN signed_at   IS NOT NULL THEN app_id END)            AS contracts_signed,
        COUNT(DISTINCT CASE WHEN activated_d14_at IS NOT NULL THEN app_id END)       AS activated_d14
    FROM rko_applications
    WHERE created_at >= DATE '2026-01-01'
      AND created_at <  DATE '2026-04-01'
    GROUP BY tariff_code, channel
)
SELECT
    tariff_code,
    channel,
    apps_submitted,
    kyc_passed,
    ROUND(100.0 * kyc_passed        / NULLIF(apps_submitted, 0), 1) AS cr_submit_to_kyc_pct,
    accounts_reserved,
    ROUND(100.0 * accounts_reserved / NULLIF(kyc_passed, 0), 1)     AS cr_kyc_to_reserve_pct,
    contracts_signed,
    ROUND(100.0 * contracts_signed  / NULLIF(accounts_reserved, 0), 1) AS cr_reserve_to_sign_pct,
    activated_d14,
    ROUND(100.0 * activated_d14     / NULLIF(contracts_signed, 0), 1)  AS cr_sign_to_d14_pct,
    ROUND(100.0 * activated_d14     / NULLIF(apps_submitted, 0), 1)    AS cr_e2e_d14_pct
FROM funnel_by_app
ORDER BY tariff_code, activated_d14 DESC;


-- ----------------------------------------------------------------------------
-- QUERY 2: SLA и время прохождения этапов (Time-to-Account / Time-to-First-Tx)
-- Назначение: контроль SLA (резерв <= 5 сек, подписание <= 24 ч) и поиск «застрявших» заявок
-- ----------------------------------------------------------------------------
WITH stage_durations AS (
    SELECT
        app_id,
        tariff_code,
        EXTRACT(EPOCH FROM (reserved_at - created_at))                   AS sec_submit_to_reserve,
        EXTRACT(EPOCH FROM (signed_at   - reserved_at)) / 3600.0         AS hrs_reserve_to_sign,
        EXTRACT(EPOCH FROM (activated_d14_at - signed_at)) / 86400.0     AS days_sign_to_d14,
        CASE
            WHEN reserved_at IS NOT NULL AND signed_at IS NULL
                 AND EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - reserved_at)) > 86400
                THEN 1 ELSE 0
        END                                                              AS stuck_over_24h_flag
    FROM rko_applications
    WHERE created_at >= DATE '2026-01-01'
)
SELECT
    tariff_code,
    COUNT(*)                                                                                    AS total_apps,
    ROUND(AVG(sec_submit_to_reserve)::numeric, 1)                                               AS avg_sec_reserve,
    PERCENTILE_CONT(0.90) WITHIN GROUP (ORDER BY sec_submit_to_reserve)                         AS p90_sec_reserve,
    ROUND(AVG(hrs_reserve_to_sign)::numeric, 1)                                                 AS avg_hrs_to_sign,
    PERCENTILE_CONT(0.90) WITHIN GROUP (ORDER BY hrs_reserve_to_sign)                           AS p90_hrs_to_sign,
    ROUND(AVG(days_sign_to_d14)::numeric, 1)                                                    AS avg_days_to_d14,
    SUM(stuck_over_24h_flag)                                                                    AS stuck_over_24h_cnt
FROM stage_durations
GROUP BY tariff_code
ORDER BY tariff_code;


-- ----------------------------------------------------------------------------
-- QUERY 3: Когортный Retention (M1–M3) и Revenue (ARPU / Contribution Margin)
-- Назначение: проверка удержания и монетизации активированных МСБ-клиентов по тарифам
-- ----------------------------------------------------------------------------
WITH cohorts AS (
    SELECT
        app_id,
        tariff_code,
        DATE_TRUNC('month', activated_d14_at)::date AS cohort_month
    FROM rko_applications
    WHERE activated_d14_at IS NOT NULL
),
monthly_activity AS (
    SELECT
        c.cohort_month,
        c.tariff_code,
        c.app_id,
        b.billing_month,
        (EXTRACT(YEAR  FROM AGE(b.billing_month, c.cohort_month)) * 12
       + EXTRACT(MONTH FROM AGE(b.billing_month, c.cohort_month)))::int AS month_offset,
        (b.monthly_fee_rub + b.tx_fee_rub + b.interchange_rub)          AS revenue_rub,
        (b.monthly_fee_rub + b.tx_fee_rub + b.interchange_rub - b.var_cost_rub) AS cm_rub
    FROM cohorts c
    LEFT JOIN rko_tariff_billing b
           ON b.app_id = c.app_id
          AND b.billing_month >= c.cohort_month
)
SELECT
    cohort_month,
    tariff_code,
    COUNT(DISTINCT app_id)                                                              AS cohort_size,
    COUNT(DISTINCT CASE WHEN month_offset = 1 AND revenue_rub > 0 THEN app_id END)      AS retained_m1,
    COUNT(DISTINCT CASE WHEN month_offset = 2 AND revenue_rub > 0 THEN app_id END)      AS retained_m2,
    COUNT(DISTINCT CASE WHEN month_offset = 3 AND revenue_rub > 0 THEN app_id END)      AS retained_m3,
    ROUND(100.0 * COUNT(DISTINCT CASE WHEN month_offset = 1 AND revenue_rub > 0 THEN app_id END)
          / NULLIF(COUNT(DISTINCT app_id), 0), 1)                                       AS retention_m1_pct,
    ROUND(100.0 * COUNT(DISTINCT CASE WHEN month_offset = 3 AND revenue_rub > 0 THEN app_id END)
          / NULLIF(COUNT(DISTINCT app_id), 0), 1)                                       AS retention_m3_pct,
    ROUND(AVG(CASE WHEN month_offset = 1 THEN revenue_rub END)::numeric, 0)             AS arpu_m1_rub,
    ROUND(AVG(CASE WHEN month_offset = 1 THEN cm_rub END)::numeric, 0)                  AS cm_m1_rub
FROM monthly_activity
GROUP BY cohort_month, tariff_code
ORDER BY cohort_month, tariff_code;


-- ----------------------------------------------------------------------------
-- QUERY 4: Guardrail-мониторинг 115-ФЗ, каннибализации тарифов и «спящих» счетов
-- Назначение: раннее обнаружение перекоса риск-политики или засилья неактивного «Старта»
-- ----------------------------------------------------------------------------
WITH portfolio_guardrails AS (
    SELECT
        a.tariff_code,
        COUNT(DISTINCT a.app_id)                                                              AS total_apps,
        ROUND(100.0 * COUNT(DISTINCT CASE WHEN a.kyc_decision = 'REJECT_115FZ' THEN a.app_id END)
              / NULLIF(COUNT(DISTINCT a.app_id), 0), 1)                                       AS reject_115fz_pct,
        ROUND(100.0 * COUNT(DISTINCT CASE WHEN a.kyc_decision = 'MANUAL_REVIEW' THEN a.app_id END)
              / NULLIF(COUNT(DISTINCT a.app_id), 0), 1)                                       AS manual_review_pct,
        COUNT(DISTINCT CASE WHEN a.signed_at IS NOT NULL THEN a.app_id END)                   AS signed_accounts,
        COUNT(DISTINCT CASE WHEN a.signed_at IS NOT NULL AND a.activated_d14_at IS NULL
                            THEN a.app_id END)                                                AS dormant_accounts,
        ROUND(100.0 * COUNT(DISTINCT CASE WHEN a.signed_at IS NOT NULL AND a.activated_d14_at IS NULL
                                          THEN a.app_id END)
              / NULLIF(COUNT(DISTINCT CASE WHEN a.signed_at IS NOT NULL THEN a.app_id END), 0), 1)
                                                                                              AS dormant_rate_pct
    FROM rko_applications a
    WHERE a.created_at >= DATE '2026-01-01'
    GROUP BY a.tariff_code
)
SELECT
    tariff_code,
    total_apps,
    reject_115fz_pct,
    manual_review_pct,
    signed_accounts,
    dormant_accounts,
    dormant_rate_pct,
    CASE
        WHEN reject_115fz_pct > 25.0 THEN 'ALERT: высокая доля автоотказов 115-ФЗ — проверить правила'
        WHEN dormant_rate_pct > 40.0 THEN 'ALERT: >40% спящих счетов — усилить welcome-триггеры D3/D7'
        ELSE 'OK'
    END AS guardrail_status
FROM portfolio_guardrails
ORDER BY tariff_code;
