# Kaiten Sandbox «ФитАтлетик 2.0» (PO-proof · российский аналог Jira)

Полный набор рабочих Scrum/PO-артефактов для **Kaiten (`kaiten.ru`)** — российского таск-трекера из Реестра отечественного ПО, работающего в РФ без VPN и поддерживающего Scrum-доски, WIP-лимиты, дорожки (Swimlanes), чек-листы AC, размер SP, диаграмму сгорания (Burndown) и нативный импорт CSV/XLS.

Построен поверх реальных продуктовых фактов кейса **К2 («ФитАтлетик»)** (`cases/k2-gym-product/`).

## Главный документ
- [Kaiten_sandbox_FitAtletic.pdf](Kaiten_sandbox_FitAtletic.pdf) — полная версия PDF (со встроенными графиками, матрицей RICE и Scrum-доской Kaiten).
- [Kaiten_sandbox_FitAtletic.md](Kaiten_sandbox_FitAtletic.md) — исходник в Markdown.

## Визуальные артефакты (HiDPI PNG)
- [board_sprint1_kaiten.png](board_sprint1_kaiten.png) — Scrum-доска Kaiten Sprint 1 (`FIT Board`: WIP-лимиты, дорожка Epic `FIT-1`, чек-листы AC, 21/21 SP).
- [rice_moscow_matrix.png](rice_moscow_matrix.png) — ранжирование 12 карточек по RICE и матрица `Value vs Effort` (Quick Wins / Core Bets / Fill-ins / Defer).
- [burndown_sprint1.png](burndown_sprint1.png) — диаграмма сгорания (Burndown) Sprint 1 за 10 рабочих дней (21 SP → 0 SP).

## Данные и импорт в Kaiten (`kaiten.ru`)
- [kaiten_import_fit_atletic.csv](kaiten_import_fit_atletic.csv) — готовый CSV под нативный импорт Kaiten (`Пространство → Импортировать → CSV/XLS`): 1-й столбец `Название`, поля `Тип карточки`, `Размер (SP)`, `Приоритет`, `MoSCoW`, `RICE`, `Спринт`, `Описание и Acceptance Criteria` + 5 столбцов-колонок доски (`К выполнению`, `Бэклог`, `В работе`, `QA / Приёмка AC`, `Готово`) для автоматической раскладки 13 карточек (Epic + 12 задач).
- [prioritization_rice_moscow.csv](prioritization_rice_moscow.csv) — расчётная таблица RICE + MoSCoW по всем 12 карточкам.
- [burndown_sprint1.csv](burndown_sprint1.csv) — таблица daily burndown Sprint 1 (Д0–Д10, Ideal vs Actual SP).

## Как импортировать в живой Kaiten за 3 минуты
1. Зарегистрируйтесь на `kaiten.ru` (бесплатный тариф) и создайте пространство **«ФитАтлетик»**.
2. Нажмите **«Импортировать → CSV/XLS»** и загрузите `kaiten_import_fit_atletic.csv`.
3. В мастере импорта назначьте столбец `Название` названием карточки, `Размер (SP)` — размером, `Описание и Acceptance Criteria` — описанием, а столбцы-статусы (`К выполнению`, `Бэклог`, `В работе`, `QA / Приёмка AC`, `Готово (Sprint 1)`) — колонками доски.

---

*Синтетический прогон (Kaiten Sandbox) поверх реальных продуктовых фактов К2. Оценки Reach/Effort и ход Sprint 1 — синтетика; реальные ПДн и ИНН не используются.*
