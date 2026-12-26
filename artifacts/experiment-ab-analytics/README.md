# Дизайн A/B-экспериментов и аналитика (РКО МСБ, «Банк N»)

Расчёт размера выборки, воспроизводимый Python-скрипт симуляции (`seed = 42`), SQL-запросы для DWH (SRM, ITT, инкрементальная маржа) и регламент принятия решений (`Ship / Iterate / Rollback / Stop Early`) для продукта РКО МСБ («Банк N»).

> **Происхождение данных:** в реальном банковском опыте (К1) онлайн A/B-тестов на промышленном трафике не было (в резюме это отражено как базовый уровень и зона развития). Расчёты и результаты в папке выполнены на воспроизводимой модельной симуляции (`seed = 42`).

## Состав материалов

| Файл | Назначение |
| --- | --- |
| `AB_Experiment_Design_Fintech.md` | Полная спецификация дизайна, расчётов, симуляции и регламента решений |
| `AB_Experiment_Design_Fintech.pdf` | Вёрстка в PDF для просмотра и отправки |
| `ab_sample_size_and_eval.py` | Исполняемый Python-модуль (только стандартная библиотека): расчёт выборки (мощность 80%/90%), z-тест для двух долей, 95% ДИ, SRM chi-square и воспроизводимая симуляция (`seed = 42`) |
| `ab_experiment_analysis.sql` | 3 SQL-запроса (PostgreSQL / ClickHouse): SRM-проверка, ITT основная метрика + Guardrails, инкрементальная маржа |
| `ab_experiments_design.csv` | Выгрузка расчёта размера выборки и длительности для Exp-1 и Exp-2 |
| `ab_synthetic_results.csv` | Выгрузка результатов симуляции 3 экспериментов (2 Ship + 1 Rollback) |
| `ab_sample_size_curves.png` | График: кривые выборки 80%/90% vs MDE и карточки дизайна Exp-1 и Exp-2 |
| `ab_lift_confidence_intervals.png` | График: Forest Plot абсолютного Lift и 95% ДИ с карточками решений |
| `ab_decision_framework.png` | Схема: 3 этапа проверки качества данных и матрица Ship / Iterate / Rollback / Stop Early |

## Проверка воспроизводимости

```bash
python3 artifacts/experiment-ab-analytics/ab_sample_size_and_eval.py
```

Команда без внешних зависимостей пересчитывает и обновляет `ab_experiments_design.csv` и `ab_synthetic_results.csv` при фиксированном `seed = 42`.
