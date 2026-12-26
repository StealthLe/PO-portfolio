-- ============================================================================
-- A/B Experiment Analysis SQL Pack (SME RKO — «Банк N», ANSI PostgreSQL / ClickHouse)
-- Таблицы DWH:
--   ab_assignments (exp_id, client_hash_id, variant, assigned_at)
--   rko_applications (app_id, client_hash_id, tariff_code, kyc_decision,
--                     created_at, reserved_at, signed_at, activated_d14_at)
--   rko_tariff_billing (app_id, tariff_code, billing_month,
--                       monthly_fee_rub, tx_fee_rub, interchange_rub, var_cost_rub)
-- ============================================================================

-- ----------------------------------------------------------------------------
-- QUERY 1: Проверка Sample Ratio Mismatch (SRM) и баланса сплита 50/50
-- Назначение: до интерпретации результатов убедиться, что сплит не сломан (p > 0.01)
-- ----------------------------------------------------------------------------
WITH arm_counts AS (
    SELECT
        exp_id,
        COUNT(DISTINCT CASE WHEN variant = 'control'   THEN client_hash_id END) AS n_control,
        COUNT(DISTINCT CASE WHEN variant = 'treatment' THEN client_hash_id END) AS n_treatment,
        COUNT(DISTINCT client_hash_id)                                          AS n_total
    FROM ab_assignments
    WHERE exp_id IN ('EXP_1_CALC', 'EXP_2_UPSELL', 'EXP_3_ACQ_BANNER')
    GROUP BY exp_id
)
SELECT
    exp_id,
    n_control,
    n_treatment,
    ROUND(100.0 * n_control   / NULLIF(n_total, 0), 2) AS control_share_pct,
    ROUND(100.0 * n_treatment / NULLIF(n_total, 0), 2) AS treatment_share_pct,
    ROUND(
        POWER(n_control - n_total * 0.5, 2) / NULLIF(n_total * 0.5, 0)
      + POWER(n_treatment - n_total * 0.5, 2) / NULLIF(n_total * 0.5, 0)
    , 4) AS chi2_stat,
    CASE
        WHEN ABS(100.0 * n_control / NULLIF(n_total, 0) - 50.0) > 1.0
            THEN 'ALERT_SRM: проверить сплит и дедупликацию'
        ELSE 'OK_BALANCED'
    END AS srm_status
FROM arm_counts
ORDER BY exp_id;


-- ----------------------------------------------------------------------------
-- QUERY 2: Primary Metric + Guardrails по вариантам (ITT — Intention-to-Treat)
-- Назначение: расчёт конверсии на всех рандомизированных пользователей (без смещения)
-- ----------------------------------------------------------------------------
WITH user_metrics AS (
    SELECT
        ab.exp_id,
        ab.variant,
        ab.client_hash_id,
        MAX(CASE WHEN a.app_id IS NOT NULL THEN 1 ELSE 0 END)                      AS has_app,
        MAX(CASE WHEN a.kyc_decision = 'REJECT_115FZ' THEN 1 ELSE 0 END)           AS is_reject_115,
        MAX(CASE WHEN a.tariff_code IN ('BIZ', 'PRO') THEN 1 ELSE 0 END)           AS is_paid_tariff,
        MAX(CASE WHEN a.activated_d14_at IS NOT NULL THEN 1 ELSE 0 END)            AS is_active_d14
    FROM ab_assignments ab
    LEFT JOIN rko_applications a
           ON a.client_hash_id = ab.client_hash_id
          AND a.created_at >= ab.assigned_at
    WHERE ab.exp_id = 'EXP_1_CALC'
    GROUP BY ab.exp_id, ab.variant, ab.client_hash_id
)
SELECT
    exp_id,
    variant,
    COUNT(*)                                                     AS users_assigned,
    SUM(has_app)                                                 AS apps_cnt,
    ROUND(100.0 * AVG(has_app::int), 2)                          AS cr_visit_to_app_pct,
    ROUND(100.0 * AVG(is_paid_tariff::int), 2)                   AS guardrail_paid_share_pct,
    ROUND(100.0 * SUM(is_reject_115) / NULLIF(SUM(has_app), 0), 2) AS guardrail_115_reject_pct,
    ROUND(100.0 * AVG(is_active_d14::int), 2)                    AS cr_visit_to_d14_pct
FROM user_metrics
GROUP BY exp_id, variant
ORDER BY exp_id, variant;


-- ----------------------------------------------------------------------------
-- QUERY 3: Инкрементальная маржа (Incremental Contribution Margin) для Exp-2
-- Назначение: оценить экономический эффект апсейла «Старт» -> «Бизнес» за 30 дней
-- ----------------------------------------------------------------------------
WITH upsell_cm AS (
    SELECT
        ab.variant,
        ab.client_hash_id,
        COALESCE(SUM(b.monthly_fee_rub + b.tx_fee_rub + b.interchange_rub - b.var_cost_rub), 0) AS cm_rub
    FROM ab_assignments ab
    LEFT JOIN rko_tariff_billing b
           ON b.app_id IN (SELECT app_id FROM rko_applications WHERE client_hash_id = ab.client_hash_id)
    WHERE ab.exp_id = 'EXP_2_UPSELL'
    GROUP BY ab.variant, ab.client_hash_id
)
SELECT
    variant,
    COUNT(*)                                                AS users_cnt,
    ROUND(AVG(cm_rub)::numeric, 1)                          AS mean_cm_per_user_rub,
    ROUND(PERCENTILE_CONT(0.50) WITHIN GROUP (ORDER BY cm_rub)::numeric, 1) AS median_cm_rub,
    ROUND(SUM(cm_rub)::numeric, 0)                          AS total_cm_rub
FROM upsell_cm
GROUP BY variant
ORDER BY variant;
