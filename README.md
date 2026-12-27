# PO-portfolio — Product Owner / Менеджер продукта (финтех, банковские продукты)

Моё портфолио и карточка резюме для роли **Product Owner / Менеджер продукта (финтех)**: кейсы К1–К5 в продуктовой логике (операционная модель банка, тарифы, удержание, unit-экономика, CJM, пользовательские истории и критерии приёмки, измеримые гейты качества, годовой бюджет ~0,5 млрд ₽ как финансовый продукт) и **5 рабочих продуктовых артефактов** (исследование продукта, годовая стратегия и OKR/Roadmap, PRD + архитектура C4 + SQL по РКО МСБ, доска спринта в Kaiten, дизайн A/B-экспериментов на Python и SQL).

> **Профиль:** 16 лет в банковской сфере (руководитель дополнительного офиса), собственный действующий сервисный бизнес и 8 лет в роли председателя комитета по бюджету и налогам (годовой бюджет ~0,5 млрд ₽). Опираюсь на практику управления банковским отделением, P&L, бюджетирования, требованиями и качеством сервиса. Коммерческого опыта с цифровыми продуктовыми метриками (DAU/MAU, онлайн A/B-тесты на трафике, конверсии цифровых воронок) не было — это зона моего ближайшего профессионального развития.

## Структура репозиториев

| Репозиторий | Назначение | Статус |
|---|---|---|
| **PO-portfolio** (текущий) | Продуктовая оптика: карточка hh.ru, кейсы К1–К5, 5 рабочих продуктовых артефактов | Основной репозиторий |
| [PM-portfolio](https://github.com/StealthLe/PM-portfolio) | Проектная оптика: базовые факты К1–К5, артефакты A1–A6, презентация | Источник фактов (read-only) |
| [case1-faq-bot](https://github.com/StealthLe/case1-faq-bot) | Кодовая база, база знаний v0.2, тестовый стенд, отчёты прогонов и демо FAQ-бота К4 (v1.4) | Код и отчёты (read-only) |

## Содержание

### 1. Резюме (формат hh.ru)
- [resume/PO_resume.md](resume/PO_resume.md) · [Коровяковский_Иван_Вячеславович_PO.pdf](resume/Коровяковский_Иван_Вячеславович_PO.pdf) — резюме Product Owner / Менеджер продукта (финтех, банки, цифровые сервисы) по структуре hh.ru (вилка 350 000 ₽ на руки, полная хронология 2003–2026, 3 уровня навыков, кейсы К1–К5, честные границы).

### 2. Кейсы в продуктовой оптике

| Кейс | Продуктовый фокус | Ключевые факты и статус | Файлы |
|---|---|---|---|
| **[К2 · «ФитАтлетик»](cases/k2-gym-product/)** *(основной продуктовый кейс)* | Тарифная сетка, управление загрузкой по окнам, удержание, unit-экономика (LTV/CAC) | Мой реальный бизнес (2015 → 2018): запуск 2,8 млн ₽, выручка 100 → 400+ тыс. ₽/мес, загрузка 70%, прибыль со 2-го года; LTV/CAC — расчётная модель | [MD](cases/k2-gym-product/K2_product_case.md) · [PDF](cases/k2-gym-product/K2_product_case.pdf) |
| **[К3 · Клиентопоток банка](cases/k3-client-journey/)** | Клиентский путь (AS-IS → TO-BE), BPMN 2.0, User Stories + AC, RICE/MoSCoW, критерии пилота | Модельные замеры (2 дня, 52 талона): отток 9,6%, бумага 27,7%, p90 40 мин; 5 решений TO-BE (расчётный эффект ~2–2,5 ч/день до пилота); схема без внедрения | [MD](cases/k3-client-journey/K3_po_case.md) · [PDF](cases/k3-client-journey/K3_po_case.pdf) · BPMN + дашборд |
| **[К4 · FAQ-бот «Заречный»](cases/k4-faq-bot-po/)** | Бэклог требований, критерии приёмки, измеримые тесты качества, итерации v1.0 → v1.4 | Фактический прогон v1.4: сет40 **49.88/50**, мусор **10/10**, **0 критических ошибок**; MVP принят мной с ограничениями (формальный PASS не заявлен, моя слепая проверка не проводилась) | [MD](cases/k4-faq-bot-po/K4_po_case.md) · [PDF](cases/k4-faq-bot-po/K4_po_case.pdf) · [репо бота](https://github.com/StealthLe/case1-faq-bot) |
| **[К5 · Бюджет как финансовый продукт](cases/k5-budget-product/)** | Financial Product Ownership, backlog 12 программ, MoSCoW/RICE, roadmap и сессии-итерации, план/факт и acceptance, defect-detection R1–R8 | Реальные публичные данные (2025–2027): доходы `538,7 млн ₽`, расходы `543,2 млн ₽`, дефицит `27,1 → 4,5 млн ₽` (−83,4%), долг `38,0 млн ₽` КО-only, гарантии = 0; моя роль — председатель комитета (2-й срок, 8 лет; не CFO и не глава) | [Кейс MD](cases/k5-budget-product/K5_po_case.md) · [PDF](cases/k5-budget-product/K5_po_case.pdf) · [PO-рамка MD](cases/k5-budget-product/K5_po_framework.md) · [PDF](cases/k5-budget-product/K5_po_framework.pdf) · 5 CSV + R1–R8 |
| **[К1 · Операционный контекст](cases/k1-operating-context/)** | Банковский домен (4 контура отделения), стейкхолдеры, контроль качества, поэтапный запуск | Реальные результаты: **20 → 4 FTE** без потери качества, **40/63 → топ-15** за 2 месяца | [MD](cases/k1-operating-context/K1_context.md) |

### 3. Презентации PO (с расшифровкой терминологии)

Отдельный пакет презентаций для Product Owner / Менеджера продукта (от моего первого лица, без соавторства, с глоссарием терминов в каждом документе; пересборка: `cd tools && npm run build:presentation`).

| Документ | Назначение | Файлы |
|---|---|---|
| **[Сводная презентация PO-портфолио](presentation/PO_portfolio_presentation.md)** | Позиционирование, честные границы, карта К1–К5 и 5 артефактов, слайды по кейсам и единый глоссарий терминов (4 блока) | [MD](presentation/PO_portfolio_presentation.md) · [PDF](presentation/PO_portfolio_presentation.pdf) |
| **[Матрица PO-компетенций](presentation/PO_skills_matrix.md)** | Уровни владения навыками, доказательная база, зоны роста и расшифровка терминов | [MD](presentation/PO_skills_matrix.md) · [PDF](presentation/PO_skills_matrix.pdf) |
| **[Презентация К1 · Операционная модель ДО](presentation/K1_po_brief.md)** | Краткий питч кейса К1 + расшифровка терминов | [MD](presentation/K1_po_brief.md) · [PDF](presentation/K1_po_brief.pdf) |
| **[Презентация К2 · «ФитАтлетик»](presentation/K2_po_brief.md)** | Краткий питч кейса К2 (тарифы, загрузка, unit-экономика) + расшифровка терминов | [MD](presentation/K2_po_brief.md) · [PDF](presentation/K2_po_brief.pdf) |
| **[Презентация К3 · Клиентопоток банка](presentation/K3_po_brief.md)** | Краткий питч кейса К3 (CJM, BPMN, User Stories, AC, пилот) + расшифровка терминов | [MD](presentation/K3_po_brief.md) · [PDF](presentation/K3_po_brief.pdf) |
| **[Презентация К4 · FAQ-бот «Заречный»](presentation/K4_po_brief.md)** | Краткий питч кейса К4 (требования, Quality Gates, приёмка AI-MVP) + расшифровка терминов | [MD](presentation/K4_po_brief.md) · [PDF](presentation/K4_po_brief.pdf) |
| **[Презентация К5 · Бюджет как продукт](presentation/K5_po_brief.md)** | Краткий питч кейса К5 (Financial PO, 12 программ, R1–R8, публичные данные) + расшифровка терминов | [MD](presentation/K5_po_brief.md) · [PDF](presentation/K5_po_brief.pdf) |

### 4. Рабочие продуктовые артефакты

- **[Kaiten: бэклог и спринт «ФитАтлетик 2.0»](artifacts/kaiten-sandbox/)** — декомпозиция `Epic FIT-1 → 12 User Stories & Tasks + чек-листы AC`, приоритизация RICE/MoSCoW, доска Sprint 1 (21/21 SP), диаграмма сгорания и ретроспектива в российском трекере **Kaiten (`kaiten.ru`)** на базе данных моего кейса К2.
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
- **[Дизайн A/B-экспериментов и аналитика (РКО МСБ, «Банк N»)](artifacts/experiment-ab-analytics/)** *(SYNTHETIC — метод-демо)* — расчёт размера выборки (α = 0.05, мощность 80%/90%), воспроизводимый расчёт на Python (`seed = 42`, только стандартная библиотека) для 3 экспериментов (2 раскатки + 1 откат при просадке основного шага), 3 SQL-запроса (SRM, ITT Primary + Guardrails, инкрементальная маржа) и регламент принятия решений.
  - [AB_Experiment_Design_Fintech.md](artifacts/experiment-ab-analytics/AB_Experiment_Design_Fintech.md) · [AB_Experiment_Design_Fintech.pdf](artifacts/experiment-ab-analytics/AB_Experiment_Design_Fintech.pdf)
  - Код и SQL: [ab_sample_size_and_eval.py](artifacts/experiment-ab-analytics/ab_sample_size_and_eval.py) · [ab_experiment_analysis.sql](artifacts/experiment-ab-analytics/ab_experiment_analysis.sql) · [ab_experiments_design.csv](artifacts/experiment-ab-analytics/ab_experiments_design.csv) · [ab_synthetic_results.csv](artifacts/experiment-ab-analytics/ab_synthetic_results.csv)
  - Графики: [Кривые выборки](artifacts/experiment-ab-analytics/ab_sample_size_curves.png) · [95% доверительные интервалы](artifacts/experiment-ab-analytics/ab_lift_confidence_intervals.png) · [Протокол Ship / Iterate / Rollback](artifacts/experiment-ab-analytics/ab_decision_framework.png)
- **[Product Discovery: CustDev, JTBD, OST и карта допущений (РКО МСБ, «Банк N»)](artifacts/discovery-custdev-interviews/)** *(SYNTHETIC — метод-демо)* — этап исследования до постановки в разработку: гайд глубинного интервью (*The Mom Test*), карта сил перехода JTBD (`Push / Pull / Anxiety / Habit`), дерево возможностей и решений (OST, 4 возможности → 8 решений), матрица допущений (10 гипотез V/U/F/B + 4 приоритетные проверки) и шаблон кодирования 12 интервью.
  - [Product_Discovery_CustDev_SME.md](artifacts/discovery-custdev-interviews/Product_Discovery_CustDev_SME.md) · [Product_Discovery_CustDev_SME.pdf](artifacts/discovery-custdev-interviews/Product_Discovery_CustDev_SME.pdf)
  - Схемы: [Opportunity Solution Tree](artifacts/discovery-custdev-interviews/opportunity_solution_tree.png) · [Силы прогресса JTBD](artifacts/discovery-custdev-interviews/jtbd_forces_diagram.png) · [Матрица допущений](artifacts/discovery-custdev-interviews/assumption_priority_matrix.png)
  - Таблицы CSV: [jtbd_and_ost.csv](artifacts/discovery-custdev-interviews/jtbd_and_ost.csv) · [assumption_tests.csv](artifacts/discovery-custdev-interviews/assumption_tests.csv) · [custdev_synthetic_synthesis.csv](artifacts/discovery-custdev-interviews/custdev_synthetic_synthesis.csv)

## Навыки и инструменты

| Уровень | Навыки |
|---|---|
| **Продвинутый** | Управление продуктом (PO/PM), Financial Product Ownership, бюджетирование и контроль исполнения, бэклог, User Stories и Acceptance Criteria, приоритизация RICE/MoSCoW, Roadmap, CJM (AS-IS → TO-BE, BPMN 2.0), unit-экономика (LTV/CAC), тарифное моделирование, управление стейкхолдерами, реестр рисков (RAID), контроль качества по измеримым критериям, системный анализ, MS Excel |
| **Средний** | SQL (JOIN, агрегации, оконные функции), Python (обработка данных), Kaiten / Jira / Confluence (Epic → Story → Sprint), Miro, draw.io, Agile / Scrum / Waterfall / Hybrid, AI/LLM (Qwen, GigaChat) — как прикладной инструмент для постановки задач и проверки результата |
| **Базовый** | Power BI / дашборды, A/B-тестирование (в плане развития), CAPEX / OPEX, SDLC / UAT |

*Сертификаты не заявляются.*

## Сборка PDF

```bash
cd tools
npm install
npm run build   # собирает все 17 PDF (K2–K5, 7 презентаций PO, Kaiten, PRD, Strategy, A/B, Discovery)
```

## Происхождение данных и дисклеймер

- **К1:** мои реальные карьерные результаты (`20 → 4 FTE`, `40/63 → топ-15 за 2 месяца`); процессные расчёты выполнены на модельных данных; название банка и внутренние документы не публикуются.
- **К2:** мой реальный бизнес (ИП, Новокубанск); бюджет, выручка, себестоимость и загрузка — мои фактические данные; финотчётность и ИНН не раскрываются; расчёт LTV/CAC выполнен по модельным допущениям.
- **К3:** модельные журналы обслуживания (2 дня, 52 талона), откалиброванные по моим экспертным оценкам; расчётный эффект `~2–2,5 ч/день` и ROI даны до пилота, внедрение не проводилось.
- **К4:** фактический прогон v1.4 от 24.12 (`сет40 49.88/50`, `мусор 10/10`, `0 критических ошибок`); банк анонимен, база знаний синтетическая («Заречный»); MVP принят мной с ограничениями (моя слепая проверка не проводилась, формальный гейт-PASS не заявлен).
- **К5:** исключительно публичные данные бюджета Новокубанского городского поселения (проект решения-2027 + приложения 1–11, пояснительная записка, бюджетная роспись и решения сессий 2026 года, отчёт 2025 года); внутренние документы не публикуются. Моя роль — председатель комитета по бюджету и налогам (2-й срок, 8 лет), владелец финансового продукта в представительном и контрольном контуре (контроль в финальной редакции), **не CFO и не глава администрации**. Эффективность показана через документированные бюджетные решения; реестр несводок R1–R8 отражает надзорную работу комитета.
- **Рабочие артефакты МСБ («Банк N») — модельные и синтетические (SYNTHETIC):** `fintech-prd-rko`, `product-strategy-roadmap`, `experiment-ab-analytics` (`seed = 42`, **синтетика / метод-демо**) и `discovery-custdev-interviews` (**синтетика / метод-демо**) выполнены на модельных данных для вымышленного банка без привязки к реальным организациям и клиентам и **не заявляются как реальный продуктовый опыт**; карточки интервью в `custdev_synthetic_synthesis.csv` показывают формат кодирования гипотез.
