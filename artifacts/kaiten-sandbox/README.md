# Kaiten «ФитАтлетик 2.0» — бэклог, приоритизация и спринт 1

Рабочий набор Scrum/PO-артефактов для российского таск-трекера **Kaiten (`kaiten.ru`)** (доски, WIP-лимиты, дорожки, чек-листы AC, размер SP, Burndown и импорт CSV/XLS) поверх фактических данных кейса **К2 («ФитАтлетик»)** (`cases/k2-gym-product/`).

## Основной документ
- [Kaiten_sandbox_FitAtletic.pdf](Kaiten_sandbox_FitAtletic.pdf) — полная версия PDF со схемами доски, матрицы RICE и Burndown.
- [Kaiten_sandbox_FitAtletic.md](Kaiten_sandbox_FitAtletic.md) — исходник в Markdown.

## Схемы
- [board_sprint1_kaiten.png](board_sprint1_kaiten.png) — доска Kaiten Sprint 1 (`FIT Board`: WIP-лимиты, дорожка Epic `FIT-1`, чек-листы AC, 21/21 SP).
- [rice_moscow_matrix.png](rice_moscow_matrix.png) — ранжирование 12 карточек по RICE и матрица `Value vs Effort`.
- [burndown_sprint1.png](burndown_sprint1.png) — диаграмма сгорания Sprint 1 за 10 рабочих дней (`21 SP → 0 SP`).

## Данные и импорт в Kaiten (`kaiten.ru`)
- [kaiten_import_fit_atletic.csv](kaiten_import_fit_atletic.csv) — CSV под прямой импорт Kaiten (`Пространство → Импортировать → CSV/XLS`): 13 карточек (Epic + 12 задач) со столбцами-колонками доски.
- [prioritization_rice_moscow.csv](prioritization_rice_moscow.csv) — таблица RICE + MoSCoW по всем 12 карточкам.
- [burndown_sprint1.csv](burndown_sprint1.csv) — таблица ежедневного сгорания Sprint 1 (Д0–Д10).

## Как импортировать в Kaiten за 3 минуты
1. Создайте пространство **«ФитАтлетик»** на `kaiten.ru` (бесплатный тариф).
2. Нажмите **«Импортировать → CSV/XLS»** и загрузите `kaiten_import_fit_atletic.csv`.
3. В мастере импорта назначьте столбец `Название` названием карточки, `Размер (SP)` — размером, `Описание и AC` — описанием, а столбцы статусов (`К выполнению`, `Бэклог`, `В работе`, `QA / Приёмка AC`, `Готово (Sprint 1)`) — колонками доски.

---

*Расчёт RICE и ход Sprint 1 выполнены на модельных оценках поверх фактических данных К2. Реальные ПДн и ИНН не используются.*
