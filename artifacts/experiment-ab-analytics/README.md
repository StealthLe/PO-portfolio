# A/B Experiment Design & Analytics (РКО МСБ, «Банк N»)

Синтетический аналитический артефакт Senior Product Owner: статистический дизайн A/B-экспериментов, воспроизводимый Python-калькулятор выборки и симуляции (`seed=42`), SQL-запросы для DWH (SRM, ITT, Incremental CM) и протокол принятия решений (`Ship / Iterate / Rollback / Stop Early`).

> **Честная рамка:** в реальном банковском опыте Ивана (К1) онлайн A/B-тестов на промышленном трафике не было (указано как зона базового уровня и плана освоения в резюме). Данный артефакт — **воспроизводимый синтетический расчёт и симуляция (`seed=42`)**, демонстрирующие владение методологией без приписывания продакшен-опыта.

## Состав артефакта

| Файл | Назначение |
| --- | --- |
| `AB_Experiment_Design_Fintech.md` | Полная спецификация дизайна, расчётов, симуляции и протокола решений PO |
| `AB_Experiment_Design_Fintech.pdf` | Вёрстка в PDF для отправки нанимающему менеджеру / на интервью |
| `ab_sample_size_and_eval.py` | Исполняемый Python-модуль (stdlib only): расчёт выборки (мощность 80%/90%), двuproportion z-test, 95% ДИ, SRM chi-square и воспроизводимая симуляция (`seed=42`) |
| `ab_experiment_analysis.sql` | 3 SQL-запроса (PostgreSQL / ClickHouse): SRM-проверка, ITT Primary + Guardrails, Incremental CM |
| `ab_experiments_design.csv` | Выгрузка расчёта размера выборки и длительности для Exp-1 и Exp-2 |
| `ab_synthetic_results.csv` | Выгрузка результатов симуляции 3 экспериментов (2 Ship + 1 Rollback) |
| `ab_sample_size_curves.png` | HiDPI-график: кривые выборки 80%/90% vs MDE + карточки дизайна Exp-1 и Exp-2 |
| `ab_lift_confidence_intervals.png` | HiDPI-график: Forest Plot абсолютного Lift и 95% ДИ + карточки решений |
| `ab_decision_framework.png` | HiDPI-схема: 3-шаговые ворота гигиены + матрица Ship / Iterate / Rollback / Stop Early |

## Проверка воспроизводимости

```bash
python3 artifacts/experiment-ab-analytics/ab_sample_size_and_eval.py
```

Команда без внешних зависимостей пересчитывает и перезаписывает `ab_experiments_design.csv` и `ab_synthetic_results.csv` с фиксированным `seed=42`.
