# PO-portfolio — Product Owner / Менеджер продукта (финтех · банковские продукты)

Портфолио и карточка резюме для роли **Product Owner / Менеджер продукта (финтех)**: переупаковка кейсов К1–К4 в продуктовой оптике (тарифы, lifecycle, unit-экономика, CJM, user stories + acceptance criteria, eval-driven гейты приёмки) + **5 сквозных рабочих PO-артефактов** (Product Discovery, Product Strategy & OKR/Roadmap, Fintech PRD + C4 + SQL, Kaiten Sandbox Scrum-доска, A/B Experiment Design & Python/SQL).

> **Позиционирование:** 16 лет в банковской сфере (руководитель ДО) + собственный действующий сервисный бизнес = владелец сервисного/банковского продукта с реальным доменом, экономикой и культурой quality gates, а не джун после курсов. Цифровой продуктовый трекинг (DAU/MAU, A/B, конверсии цифровых воронок) не заявляю — это осознанный план ближайшей докачки.

## Разделение репозиториев

| Репозиторий | Назначение | Статус |
|---|---|---|
| **PO-portfolio** (этот репо) | Product Owner оптика: карточка hh.ru, кейсы К1–К4 в PO-рамке, 5 сквозных PO-артефактов | Основной рабочий репо |
| [PM-portfolio](https://github.com/StealthLe/PM-portfolio) | Project Manager оптика: эталон фактов К1–К4, PM-рамки, пакет артефактов A1–A6, презентация | Read-only источник фактов |
| [case1-faq-bot](https://github.com/StealthLe/case1-faq-bot) | Кодовая база, KB v0.2, eval-харнесс, гейт-отчёты и демо/видео FAQ-бота К4 (v1.4) | Read-only ссылка |

## Содержание

### 1. Резюме (карточка hh.ru)
- [resume/PO_resume.md](resume/PO_resume.md) — готовая структура для ручного заполнения hh.ru («Product Owner / Менеджер продукта (финтех · банковские продукты)», вилка 250–350 тыс. ₽, удалённо/гибрид, English A2+/B1 честно; одна карточка покрывает PO и PM).

### 2. Кейсы в продуктовой (PO) оптике

| Кейс | Продуктовый фокус (PO) | Ключевой факт / статус | Артефакты |
|---|---|---|---|
| **[К2 · «ФитАтлетик»](cases/k2-gym-product/)** *(Продукт-доказательство №1)* | Тарифная сетка · yield management · lifecycle & retention · unit-экономика (LTV/CAC) | Реальный бизнес (2015 → 2018): запуск 2,8 млн ₽, выручка 100 → 400+ тыс. ₽/мес, загрузка 70%, прибыль со 2-го года; LTV/CAC — сценарная модель | [MD](cases/k2-gym-product/K2_product_case.md) · [PDF](cases/k2-gym-product/K2_product_case.pdf) |
| **[К3 · Клиентопоток банка](cases/k3-client-journey/)** | Product Discovery · CJM (AS-IS → TO-BE) · User Stories + AC · RICE/MoSCoW · Go/No-Go Gate | Синтетика (2 дня, 52 талона): отток 9,6%, бумага 27,7%, p90 40 мин; 5 рычагов TO-BE (сценарно ~2–2,5 ч/день — не замер); blueprint без внедрения | [MD](cases/k3-client-journey/K3_po_case.md) · [PDF](cases/k3-client-journey/K3_po_case.pdf) · BPMN + дашборд |
| **[К4 · FAQ-бот «Заречный»](cases/k4-faq-bot-po/)** | Product Backlog требований · Acceptance Criteria · Eval-driven гейт · Итерации v1.0 → v1.4 · Roadmap | Measured v1.4: сет40 **49.88/50**, мусор **10/10**, **0 criticals**; MVP принят с ограничениями (формальный PASS не заявлен, owner-слепая не проводилась) | [MD](cases/k4-faq-bot-po/K4_po_case.md) · [PDF](cases/k4-faq-bot-po/K4_po_case.pdf) · [бот-репо](https://github.com/StealthLe/case1-faq-bot) |
| **[К1 · Операционный контекст](cases/k1-operating-context/)** | Доменный фундамент банка (4 контура) · стейкхолдеры · quality gates · «пилот → данные → масштаб» | Реально: **20 → 4 FTE** без потери качества, **40/63 → топ-15** за 2 мес (краткий фон) | [MD](cases/k1-operating-context/K1_context.md) |

### 3. Артефакты PO (Proof)
- **[Kaiten Sandbox «ФитАтлетик 2.0»](artifacts/kaiten-sandbox/)** — **готово (v1.0):** полный цикл Scrum/PO-артефактов в российском трекере **Kaiten (`kaiten.ru`, аналог Jira)** поверх реальных данных К2: `Epic FIT-1 → 12 User Stories & Tasks + чек-листы AC → RICE/MoSCoW → Sprint 1 Board (21/21 SP) → Burndown & Retro`. Закрывает Scrum/PO-процесс рабочими артефактами без фейкового стажа.
  - [Kaiten_sandbox_FitAtletic.md](artifacts/kaiten-sandbox/Kaiten_sandbox_FitAtletic.md) · [Kaiten_sandbox_FitAtletic.pdf](artifacts/kaiten-sandbox/Kaiten_sandbox_FitAtletic.pdf)
  - Визуалы: [Scrum-доска Kaiten Sprint 1](artifacts/kaiten-sandbox/board_sprint1_kaiten.png) · [Матрица RICE + MoSCoW](artifacts/kaiten-sandbox/rice_moscow_matrix.png) · [Burndown Sprint 1](artifacts/kaiten-sandbox/burndown_sprint1.png)
  - CSV / импорт в Kaiten: [kaiten_import_fit_atletic.csv](artifacts/kaiten-sandbox/kaiten_import_fit_atletic.csv) · [prioritization_rice_moscow.csv](artifacts/kaiten-sandbox/prioritization_rice_moscow.csv) · [burndown_sprint1.csv](artifacts/kaiten-sandbox/burndown_sprint1.csv)
- **[Финтех PRD + ТЗ + SQL: Цифровой онбординг РКО МСБ](artifacts/fintech-prd-rko/)** — **готово (v1.0):** синтетический продуктовый и системный пакет («Банк N», ИП/ООО на УСН/ПСН): тарифная модель и unit-экономика 3 пакетов (`LTV/CAC 6.04×`, `Payback 4.3 мес`), CJM `AS-IS → TO-BE` (время до реквизитов `3–5 дн. → ≤2 мин`), 8 User Stories + BDD AC, контейнерная архитектура C4 (ФНС / 115-ФЗ / 161-ФЗ / 152-ФЗ / АБС / Kafka→DWH), RAID, Tracking Plan, 4 проверенных SQL-запроса и дизайн A/B + Go/No-Go.
  - [PRD_RKO_Onboarding_SME.md](artifacts/fintech-prd-rko/PRD_RKO_Onboarding_SME.md) · [PRD_RKO_Onboarding_SME.pdf](artifacts/fintech-prd-rko/PRD_RKO_Onboarding_SME.pdf)
  - Визуалы: [CJM AS-IS→TO-BE](artifacts/fintech-prd-rko/rko_cjm_flow.png) · [Архитектура C4 + комплаенс](artifacts/fintech-prd-rko/rko_architecture_c4.png) · [Воронка и Unit-экономика](artifacts/fintech-prd-rko/rko_funnel_unit_economics.png)
  - SQL и данные: [rko_product_metrics.sql](artifacts/fintech-prd-rko/rko_product_metrics.sql) · [rko_tariffs_unit_economics.csv](artifacts/fintech-prd-rko/rko_tariffs_unit_economics.csv) · [rko_funnel_metrics.csv](artifacts/fintech-prd-rko/rko_funnel_metrics.csv)
- **[Продуктовая стратегия, OKR и Roadmap Q1–Q4 (МСБ «Банк N»)](artifacts/product-strategy-roadmap/)** — **готово (v1.0):** синтетический годовой цикл Senior PO: Strategy House (`Vision → North Star → 3 Objectives / 9 KR с Guardrails`), Outcome-Based Roadmap Q1–Q4 (`Now / Next / Later`, 10 инициатив с релизными гейтами и рамкой CAPEX/OPEX), Stakeholder Power/Interest + RACI (8 стейкхолдеров, механика снятия конфликта KPI сети ДО) и Pre-Mortem.
  - [Product_Strategy_Roadmap_SME.md](artifacts/product-strategy-roadmap/Product_Strategy_Roadmap_SME.md) · [Product_Strategy_Roadmap_SME.pdf](artifacts/product-strategy-roadmap/Product_Strategy_Roadmap_SME.pdf)
  - Визуалы: [Strategy House & OKR](artifacts/product-strategy-roadmap/strategy_house_okr.png) · [Roadmap Q1–Q4](artifacts/product-strategy-roadmap/roadmap_q1_q4.png) · [Stakeholder Matrix & RACI](artifacts/product-strategy-roadmap/stakeholder_matrix_raci.png)
  - Данные (CSV): [okr_matrix.csv](artifacts/product-strategy-roadmap/okr_matrix.csv) · [roadmap_initiatives.csv](artifacts/product-strategy-roadmap/roadmap_initiatives.csv) · [stakeholder_raci.csv](artifacts/product-strategy-roadmap/stakeholder_raci.csv)
- **[A/B Experiment Design & Analytics (РКО МСБ «Банк N»)](artifacts/experiment-ab-analytics/)** — **готово (v1.0):** воспроизводимый синтетический расчёт размера выборки (α=0.05, мощность 80%/90%), Python-симулятор (`seed=42`, stdlib only) с 3 экспериментами (2 `SHIP` + 1 `ROLLBACK` по просадке основного шага), 3 SQL-запроса (SRM chi-square, ITT Primary + Guardrails, Incremental CM) и протокол принятия решений PO.
  - [AB_Experiment_Design_Fintech.md](artifacts/experiment-ab-analytics/AB_Experiment_Design_Fintech.md) · [AB_Experiment_Design_Fintech.pdf](artifacts/experiment-ab-analytics/AB_Experiment_Design_Fintech.pdf)
  - Код и SQL: [ab_sample_size_and_eval.py](artifacts/experiment-ab-analytics/ab_sample_size_and_eval.py) · [ab_experiment_analysis.sql](artifacts/experiment-ab-analytics/ab_experiment_analysis.sql) · [ab_experiments_design.csv](artifacts/experiment-ab-analytics/ab_experiments_design.csv) · [ab_synthetic_results.csv](artifacts/experiment-ab-analytics/ab_synthetic_results.csv)
  - Визуалы: [Кривые выборки и дизайн](artifacts/experiment-ab-analytics/ab_sample_size_curves.png) · [Forest Plot & 95% ДИ](artifacts/experiment-ab-analytics/ab_lift_confidence_intervals.png) · [Протокол Ship/Iterate/Rollback](artifacts/experiment-ab-analytics/ab_decision_framework.png)
- **[Product Discovery Pack: CustDev, JTBD, OST & Assumption Mapper](artifacts/discovery-custdev-interviews/)** — **готово (v1.0):** синтетический пакет Discovery до бэклога: гайд глубинного интервью (*The Mom Test*), карта сил прогресса JTBD (`Push/Pull/Anxiety/Habit`), Opportunity Solution Tree (Тереза Торрес, 4 Opportunities → 8 Solutions), Assumption Mapper (10 допущений V/U/F/B + Top-4 карточки экспериментов) и синтетический шаблон синтеза 12 интервью.
  - [Product_Discovery_CustDev_SME.md](artifacts/discovery-custdev-interviews/Product_Discovery_CustDev_SME.md) · [Product_Discovery_CustDev_SME.pdf](artifacts/discovery-custdev-interviews/Product_Discovery_CustDev_SME.pdf)
  - Визуалы: [Opportunity Solution Tree](artifacts/discovery-custdev-interviews/opportunity_solution_tree.png) · [JTBD Forces](artifacts/discovery-custdev-interviews/jtbd_forces_diagram.png) · [Assumption Mapper](artifacts/discovery-custdev-interviews/assumption_priority_matrix.png)
  - Данные (CSV): [jtbd_and_ost.csv](artifacts/discovery-custdev-interviews/jtbd_and_ost.csv) · [assumption_tests.csv](artifacts/discovery-custdev-interviews/assumption_tests.csv) · [custdev_synthetic_synthesis.csv](artifacts/discovery-custdev-interviews/custdev_synthetic_synthesis.csv)

## Матрица навыков (по уровням: артефакт → уровень)

| Уровень | Навыки |
|---|---|
| **Продвинутый** | Управление продуктом PO/PM, backlog & user stories + acceptance criteria, приоритизация RICE/MoSCoW, roadmap, CJM / AS-IS → TO-BE (BPMN 2.0), unit-экономика LTV/CAC, тарифное моделирование, stakeholder management, risk/RAID, качество и гейты (eval-driven), системный анализ, MS Excel |
| **Средний** | SQL (JOIN / агрегации), Python (подготовка данных), Kaiten / Jira / Confluence (epic → story → sprint), Miro, draw.io, Agile / Scrum / Waterfall / Hybrid, AI/LLM (Qwen, GigaChat) — постановка задач + верификация |
| **Базовый** | Power BI / дашборды, A/B-тестирование (план освоения), CAPEX / OPEX, SDLC / UAT |

*Сертификаты не заявляются.*

## Инструменты сборки PDF

```bash
cd tools
npm install
npm run build   # пересобирает все 8 PDF (K2, K3, K4, Kaiten, PRD, Strategy, A/B, Discovery)
```

## Дисклеймер и честные границы

- **Анонимность и синтетика:** банк в кейсах К1/К3/К4 анонимизирован («Заречный» — синтетический домен К4); процессные данные и KB — синтетика; реальные банковские данные, PII, ИНН и токены не публикуются.
- **Без overclaim по digital-метрикам:** коммерческого опыта с цифровыми продуктовыми метриками (DAU/MAU, A/B-тесты, конверсии цифровых воронок) не было — позиционирование строго как Product Owner сервисного/банковского продукта; digital-аналитика в плане докачки.
- **К1:** карьерные результаты (20 → 4 FTE без потери качества; 40/63 → топ-15 за 2 месяца) — реальные; процессные расчёты — синтетика.
- **К2:** реальный бизнес владельца (ИП, Новокубанск); бюджет, выручка, себестоимость и загрузка — данные владельца; финотчётность не раскрыта, ИНН не публикуется; модель LTV/CAC — иллюстративный сценарий, не замер CRM.
- **К3:** blueprint на синтетических журналах (2 дня, 52 талона); эффект ~2–2,5 ч/день и ROI — сценарная оценка, не замер; внедрение не выполнялось.
- **К4:** значения measured (прогон v1.4, 24.12: сет40 49.88/50, мусор 10/10, 0 criticals); MVP принят с задокументированными ограничениями, формальный гейт-PASS не заявлен (owner-слепая не проводилась, генерализация ограничена).
- **Scrum/PO-процесс и цифровые эксперименты:** закрываются воспроизводимыми синтетическими артефактами в `artifacts/kaiten-sandbox/` и `artifacts/experiment-ab-analytics/` (`seed=42`), а не вымышленным стажем.
- **Новые синтетические пакеты МСБ («Банк N»):** `artifacts/fintech-prd-rko/`, `artifacts/product-strategy-roadmap/`, `artifacts/discovery-custdev-interviews/` (включая `custdev_synthetic_synthesis.csv` — учебный шаблон, не полевые интервью).
