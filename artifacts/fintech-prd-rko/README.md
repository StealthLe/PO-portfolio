# PRD + ТЗ + SQL: Цифровой онбординг РКО и тарифов МСБ

Продуктовая и системная спецификация для модельного **«Банка N»** (сегмент ИП и ООО на УСН/ПСН, 1–15 сотрудников): тарифная модель и unit-экономика, CJM `AS-IS → TO-BE`, требования BDD AC, архитектура C4 с контурами 152-ФЗ / 115-ФЗ / 161-ФЗ, SQL-аналитика и критерии пилота Go/No-Go.

## Основной документ
- [PRD_RKO_Onboarding_SME.pdf](PRD_RKO_Onboarding_SME.pdf) — полная версия PDF со встроенными схемами.
- [PRD_RKO_Onboarding_SME.md](PRD_RKO_Onboarding_SME.md) — исходник в Markdown.

## Схемы
- [rko_cjm_flow.png](rko_cjm_flow.png) — CJM и сквозной поток онбординга (`AS-IS → TO-BE`, SLA, отвалы и 3 контура фоллбэка).
- [rko_architecture_c4.png](rko_architecture_c4.png) — контейнерная архитектура интеграций (Витрина → API Gateway → Orchestrator → ФНС / 115-ФЗ / АБС / Kafka → DWH).
- [rko_funnel_unit_economics.png](rko_funnel_unit_economics.png) — воронка конверсии (`1 000 заявок → 255 активаций D14` vs 98 AS-IS) и unit-экономика 3 тарифов РКО.

## Данные и SQL-аналитика
- [rko_product_metrics.sql](rko_product_metrics.sql) — 4 аналитических SQL-запроса (PostgreSQL / ClickHouse): сквозная воронка по тарифам и каналам, SLA и p90, когортный Retention M1–M3 + ARPU/CM, мониторинг 115-ФЗ и неактивных счетов.
- [rko_tariffs_unit_economics.csv](rko_tariffs_unit_economics.csv) — расчёт unit-экономики 3 тарифов («Старт», «Бизнес», «Профи» + Blended: LTV 39 647 ₽, CAC 6 559 ₽, LTV/CAC 6.04×, Payback 4.3 мес).
- [rko_funnel_metrics.csv](rko_funnel_metrics.csv) — таблица конверсии 6 шагов онбординга AS-IS vs TO-BE.

---

*Модельная спецификация для вымышленного «Банка N». Показатели тарифов, пилотной воронки и дизайн A/B-теста расчётные; реальные данные банков, ПДн и ИНН не используются.*
