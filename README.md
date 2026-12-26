# PO-portfolio — Product Owner / Менеджер продукта (финтех, банковские продукты)

Портфолио и карточка резюме для роли **Product Owner / Менеджер продукта (финтех)**: кейсы К1–К4 в продуктовой логике (тарифы, удержание, unit-экономика, CJM, пользовательские истории и критерии приёмки, измеримые гейты качества) и **5 рабочих продуктовых артефактов** (исследование продукта, годовая стратегия и OKR/Roadmap, PRD + архитектура C4 + SQL по РКО МСБ, доска спринта в Kaiten, дизайн A/B-экспериментов на Python и SQL).

> **Профиль:** 16 лет в банковской сфере (руководитель дополнительного офиса) и собственный действующий сервисный бизнес. Опираюсь на практику управления банковским отделением, P&L, требованиями и качеством сервиса. Коммерческого опыта с цифровыми продуктовыми метриками (DAU/MAU, онлайн A/B-тесты на трафике, конверсии цифровых воронок) не было — это зона ближайшего профессионального развития.

## Структура репозиториев

| Репозиторий | Назначение | Статус |
|---|---|---|
| **PO-portfolio** (текущий) | Продуктовая оптика: карточка hh.ru, кейсы К1–К4, 5 рабочих продуктовых артефактов | Основной репозиторий |
| [PM-portfolio](https://github.com/StealthLe/PM-portfolio) | Проектная оптика: базовые факты К1–К4, артефакты A1–A6, презентация | Источник фактов (read-only) |
| [case1-faq-bot](https://github.com/StealthLe/case1-faq-bot) | Кодовая база, база знаний v0.2, тестовый стенд, отчёты прогонов и демо FAQ-бота К4 (v1.4) | Код и отчёты (read-only) |

## Содержание

### 1. Резюме (карточка hh.ru)
- [resume/PO_resume.md](resume/PO_resume.md) — структура для заполнения карточки hh.ru («Product Owner / Менеджер продукта (финтех, банковские продукты)», вилка 250–350 тыс. ₽, удалённо/гибрид, английский A2+/B1; одна карточка подходит для ролей PO и PM).

### 2. Кейсы в продуктовой оптике

| Кейс | Продуктовый фокус | Ключевые факты и статус | Файлы |
|---|---|---|---|
| **[К2 · «ФитАтлетик»](cases/k2-gym-product/)** *(основной продуктовый кейс)* | Тарифная сетка, управление загрузкой по окнам, удержание, unit-экономика (LTV/CAC) | Реальный бизнес (2015 → 2018): запуск 2,8 млн ₽, выручка 100 → 400+ тыс. ₽/мес, загрузка 70%, прибыль со 2-го года; LTV/CAC — расчётная модель | [MD](cases/k2-gym-product/K2_product_case.md) · [PDF](cases/k2-gym-product/K2_product_case.pdf) |
| **[К3 · Клиентопоток банка](cases/k3-client-journey/)** | Клиентский путь (AS-IS → TO-BE), BPMN 2.0, User Stories + AC, RICE/MoSCoW, критерии пилота | Модельные замеры (2 дня, 52 талона): отток 9,6%, бумага 27,7%, p90 40 мин; 5 решений TO-BE (расчётный эффект ~2–2,5 ч/день до пилота); схема без внедрения | [MD](cases/k3-client-journey/K3_po_case.md) · [PDF](cases/k3-client-journey/K3_po_case.pdf) · BPMN + дашборд |
| **[К4 · FAQ-бот «Заречный»](cases/k4-faq-bot-po/)** | Бэклог требований, критерии приёмки, измеримые тесты качества, итерации v1.0 → v1.4 | Фактический прогон v1.4: сет40 **49.88/50**, мусор **10/10**, **0 критических ошибок**; MVP принят с ограничениями (формальный PASS не заявлен, слепая проверка владельцем не проводилась) | [MD](cases/k4-faq-bot-po/K4_po_case.md) · [PDF](cases/k4-faq-bot-po/K4_po_case.pdf) · [репо бота](https://github.com/StealthLe/case1-faq-bot) |
| **[К1 · Операционный контекст](cases/k1-operating-context/)** | Банковский домен (4 контура отделения), стейкхолдеры, контроль качества, поэтапный запуск | Реальные результаты: **20 → 4 FTE** без потери качества, **40/63 → топ-15** за 2 месяца | [MD](cases/k1-operating-context/K1_context.md) |

### 3. Рабочие продуктовые артефакты

- **[Kaiten: бэклог и спринт «ФитАтлетик 2.0»](artifacts/kaiten-sandbox/)** — декомпозиция `Epic FIT-1 → 12 User Stories & Tasks + чек-листы AC`, приоритизация RICE/MoSCoW, доска Sprint 1 (21/21 SP), диаграмма сгорания и ретроспектива в российском трекере **Kaiten (`kaiten.ru`)** на базе данных кейса К2.
  - [Kaiten_sandbox_FitAtletic.md](artifacts/kaiten-sandbox/Kaiten_sandbox_FitAtletic.md) · [Kaiten_sandbox_FitAtletic.pdf](artifacts/kaiten-sandbox/Kaiten_sandbox_FitAtletic.pdf)
  - Схемы: [Доска Sprint 1](artifacts/kaiten-sandbox/board_sprint1_kaiten.png) · [Матрица RICE + MoSCoW](artifacts/kaiten-sandbox/rice_moscow_matrix.png) · [Burndown Sprint 1](artifacts/kaiten-sandbox/burndown_sprint1.png)
  - Таблицы CSV: [kaiten_import_fit_atletic.csv](artifacts/kaiten-sandbox/kaiten_import_fit_atletic.csv) · [prioritization_rice_moscow.csv](artifacts/kaiten-sandbox/prioritization_rice_moscow.csv) · [burndown_sprint1.csv](artifacts/kaiten-sandbox/burndown_sprint1.csv)
- **[PRD + ТЗ + SQL: цифровой онбординг РКО МСБ](artifacts/fintech-prd-rko/)** — продуктовая и системная спецификация для модельного «Банка N» (ИП и ООО на УСН/ПСН): тарифная модель и unit-экономика 3 пакетов (`LTV/CAC 6.04×`, окупаемость `4.3 мес`), CJM `AS-IS → TO-BE` (срок до реквизитов `3–5 дн. → ≤2 мин`), 8 User Stories + BDD AC, контейнерная архитектура C4 (ФНС, 115-ФЗ, 161-ФЗ, 152-ФЗ, АБС, Kafka → DWH), RAID, Tracking Plan и 4 SQL-запроса.
  - [PRD_RKO_Onboarding_SME.md](artifacts/fintech-prd-rko/PRD_RKO_Onboarding_SME.md) · [PRD_RKO_Onboarding_SME.pdf](artifacts/fintech-prd-rko/PRD_RKO_Onboarding_SME.pdf)
  - Схемы: [CJM AS-IS → TO-BE](artifacts/fintech-prd-rko/rko_cjm_flow.png) · [Архитектура C4 и комплаенс](artifacts/fintech-prd-rko/rko_architecture_c4.png) · [Воронка и unit-экономика](artifacts/fintech-prd-rko/rko_funnel_unit_economics.png)
  - SQL и данные: [rko_product_metrics.sql](artifacts/fintech-prd-rko/rko_product_metrics.sql) · [rko_tariffs_unit_economics.csv](artifacts/fintech-prd-rko/rko_tariffs_unit_economics.csv) · [rko_funnel_metrics.csv](artifacts/fintech-prd-rko/rko_funnel_metrics.csv)
- **[Продуктовая стратегия, OKR и Roadmap Q1–Q4 (МСБ, «Банк N»)](artifacts/product-strategy-roadmap/)** — годовое планирование продукта: дерево целей (`Vision → North Star → 3 Objectives / 9 KR с ограничениями`), дорожная карта Q1–Q4 (10 инициатив с релизными гейтами и рамкой CAPEX/OPEX), карта стейкхолдеров и RACI (8 ролей, решение конфликта KPI сети ДО) и Pre-Mortem.
  - [Product_Strategy_Roadmap_SME.md](artifacts/product-strategy-roadmap/Product_Strategy_Roadmap_SME.md) · [Product_Strategy_Roadmap_SME.pdf](artifacts/product-strategy-roadmap/Product_Strategy_Roadmap_SME.pdf)
  - Схемы: [Дерево стратегии и OKR](artifacts/product-strategy-roadmap/strategy_house_okr.png) · [Roadmap Q1–Q4](artifacts/product-strategy-roadmap/roadmap_q1_q4.png) · [Матрица стейкхолдеров и RACI](artifacts/product-strategy-roadmap/stakeholder_matrix_raci.png)
  - Таблицы CSV: [okr_matrix.csv](artifacts/product-strategy-roadmap/okr_matrix.csv) · [roadmap_initiatives.csv](artifacts/product-strategy-roadmap/roadmap_initiatives.csv) · [stakeholder_raci.csv](artifacts/product-strategy-roadmap/stakeholder_raci.csv)
- **[Дизайн A/B-экспериментов и аналитика (РКО МСБ, «Банк N»)](artifacts/experiment-ab-analytics/)** — расчёт размера выборки (α = 0.05, мощность 80%/90%), воспроизводимый расчёт на Python (`seed = 42`, только стандартная библиотека) для 3 экспериментов (2 раскатки + 1 откат при просадке основного шага), 3 SQL-запроса (SRM, ITT Primary + Guardrails, инкрементальная маржа) и регламент принятия решений.
  - [AB_Experiment_Design_Fintech.md](artifacts/experiment-ab-analytics/AB_Experiment_Design_Fintech.md) · [AB_Experiment_Design_Fintech.pdf](artifacts/experiment-ab-analytics/AB_Experiment_Design_Fintech.pdf)
  - Код и SQL: [ab_sample_size_and_eval.py](artifacts/experiment-ab-analytics/ab_sample_size_and_eval.py) · [ab_experiment_analysis.sql](artifacts/experiment-ab-analytics/ab_experiment_analysis.sql) · [ab_experiments_design.csv](artifacts/experiment-ab-analytics/ab_experiments_design.csv) · [ab_synthetic_results.csv](artifacts/experiment-ab-analytics/ab_synthetic_results.csv)
  - Графики: [Кривые выборки](artifacts/experiment-ab-analytics/ab_sample_size_curves.png) · [95% доверительные интервалы](artifacts/experiment-ab-analytics/ab_lift_confidence_intervals.png) · [Протокол Ship / Iterate / Rollback](artifacts/experiment-ab-analytics/ab_decision_framework.png)
- **[Product Discovery: CustDev, JTBD, OST и карта допущений (РКО МСБ, «Банк N»)](artifacts/discovery-custdev-interviews/)** — этап исследования до постановки в разработку: гайд глубинного интервью (*The Mom Test*), карта сил перехода JTBD (`Push / Pull / Anxiety / Habit`), дерево возможностей и решений (OST, 4 возможности → 8 решений), матрица допущений (10 гипотез V/U/F/B + 4 приоритетные проверки) и шаблон кодирования 12 интервью.
  - [Product_Discovery_CustDev_SME.md](artifacts/discovery-custdev-interviews/Product_Discovery_CustDev_SME.md) · [Product_Discovery_CustDev_SME.pdf](artifacts/discovery-custdev-interviews/Product_Discovery_CustDev_SME.pdf)
  - Схемы: [Opportunity Solution Tree](artifacts/discovery-custdev-interviews/opportunity_solution_tree.png) · [Силы прогресса JTBD](artifacts/discovery-custdev-interviews/jtbd_forces_diagram.png) · [Матрица допущений](artifacts/discovery-custdev-interviews/assumption_priority_matrix.png)
  - Таблицы CSV: [jtbd_and_ost.csv](artifacts/discovery-custdev-interviews/jtbd_and_ost.csv) · [assumption_tests.csv](artifacts/discovery-custdev-interviews/assumption_tests.csv) · [custdev_synthetic_synthesis.csv](artifacts/discovery-custdev-interviews/custdev_synthetic_synthesis.csv)

## Навыки и инструменты

| Уровень | Навыки |
|---|---|
| **Продвинутый** | Управление продуктом (PO/PM), бэклог, User Stories и Acceptance Criteria, приоритизация RICE/MoSCoW, Roadmap, CJM (AS-IS → TO-BE, BPMN 2.0), unit-экономика (LTV/CAC), тарифное моделирование, управление стейкхолдерами, реестр рисков (RAID), контроль качества по измеримым критериям, системный анализ, MS Excel |
| **Средний** | SQL (JOIN, агрегации, оконные функции), Python (обработка данных), Kaiten / Jira / Confluence (Epic → Story → Sprint), Miro, draw.io, Agile / Scrum / Waterfall / Hybrid, AI/LLM (Qwen, GigaChat) — постановка задач и проверка результата |
| **Базовый** | Power BI / дашборды, A/B-тестирование (в плане развития), CAPEX / OPEX, SDLC / UAT |

*Сертификаты не заявляются.*

## Сборка PDF

```bash
cd tools
npm install
npm run build   # собирает все 8 PDF (K2, K3, K4, Kaiten, PRD, Strategy, A/B, Discovery)
```

## Происхождение данных

- **К1:** карьерные результаты (`20 → 4 FTE`, `40/63 → топ-15 за 2 месяца`) реальные; процессные расчёты выполнены на модельных данных; название банка не публикуется.
- **К2:** реальный бизнес владельца (ИП, Новокубанск); бюджет, выручка, себестоимость и загрузка — фактические данные владельца; финотчётность и ИНН не раскрываются; расчёт LTV/CAC выполнен по модельным допущениям.
- **К3:** модельные журналы обслуживания (2 дня, 52 талона); расчётный эффект `~2–2,5 ч/день` и ROI даны до пилота, внедрение не проводилось.
- **К4:** фактический прогон v1.4 от 24.12 (`сет40 49.88/50`, `мусор 10/10`, `0 критических ошибок`); база знаний синтетическая («Заречный»); MVP принят с ограничениями (слепая проверка владельцем не проводилась, формальный гейт-PASS не заявлен).
- **Рабочие артефакты МСБ («Банк N»):** `fintech-prd-rko`, `product-strategy-roadmap`, `experiment-ab-analytics` (`seed = 42`) и `discovery-custdev-interviews` выполнены на модельных данных для вымышленного банка без привязки к реальным организациям и клиентам; карточки интервью в `custdev_synthetic_synthesis.csv` показывают формат кодирования гипотез.
