import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fontDir = path.join(__dirname, 'node_modules', 'dejavu-fonts-ttf', 'ttf');
const outPath = path.resolve(__dirname, '..', 'resume', 'Коровяковский_Иван_Вячеславович_PO.pdf');

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 38, bottom: 42, left: 40, right: 40 },
  bufferPages: true,
  info: {
    Title: 'Коровяковский Иван Вячеславович — Product Owner / Менеджер продукта',
    Author: 'Коровяковский Иван Вячеславович',
  },
});

doc.pipe(fs.createWriteStream(outPath));

doc.registerFont('Reg', path.join(fontDir, 'DejaVuSans.ttf'));
doc.registerFont('Bold', path.join(fontDir, 'DejaVuSans-Bold.ttf'));
doc.registerFont('Obl', path.join(fontDir, 'DejaVuSans-Oblique.ttf'));

const W = doc.page.width - 80; // 515.28
const C_DARK = '#1F2937';
const C_MUTED = '#5B6777';
const C_ACCENT = '#0F4C81';
const C_LINE = '#D8DEE6';
const C_BG = '#F4F7FA';

function ensureSpace(needed) {
  if (doc.y + needed > doc.page.height - 48) {
    doc.addPage();
  }
}

function sectionTitle(title) {
  ensureSpace(120);
  doc.moveDown(0.55);
  doc.font('Bold').fontSize(11.5).fillColor(C_ACCENT).text(title, 40, doc.y, { width: W });
  const y = doc.y + 3;
  doc.moveTo(40, y).lineTo(40 + W, y).strokeColor(C_LINE).lineWidth(0.75).stroke();
  doc.y = y + 8;
}

function drawExperience({ period, duration, company, meta, role, bullets }) {
  const leftW = 122;
  const gap = 14;
  const rightX = 40 + leftW + gap;
  const rightW = W - leftW - gap;

  const startY = doc.y;
  // Pre-measure right column height
  let cursorY = startY;
  doc.font('Bold').fontSize(9.8);
  cursorY += doc.heightOfString(company, { width: rightW }) + 2;
  if (meta) {
    doc.font('Reg').fontSize(8.3);
    cursorY += doc.heightOfString(meta, { width: rightW }) + 3;
  }
  doc.font('Bold').fontSize(9.2);
  cursorY += doc.heightOfString(role, { width: rightW }) + 4;
  doc.font('Reg').fontSize(8.8);
  for (const b of bullets) {
    cursorY += doc.heightOfString('•  ' + b, { width: rightW - 8 }) + 3;
  }
  const blockH = cursorY - startY;
  const usable = doc.page.height - 48 - startY;

  // Keep each entry on a single page when it fits on a fresh page
  if (blockH > usable && blockH < doc.page.height - 96) {
    doc.addPage();
  }
  const y0 = doc.y;

  // Left column
  doc.font('Bold').fontSize(8.6).fillColor(C_DARK).text(period, 40, y0, { width: leftW, lineBreak: false });
  if (duration) {
    doc.font('Reg').fontSize(8).fillColor(C_MUTED).text(duration, 40, doc.y + 2, { width: leftW, lineBreak: false });
  }

  // Right column
  doc.font('Bold').fontSize(9.5).fillColor(C_DARK).text(company, rightX, y0, { width: rightW });
  if (meta) {
    doc.font('Reg').fontSize(8.1).fillColor(C_MUTED).text(meta, rightX, doc.y + 1, { width: rightW });
  }
  doc.font('Bold').fontSize(9).fillColor(C_ACCENT).text(role, rightX, doc.y + 2, { width: rightW });
  doc.y += 2.5;

  for (const b of bullets) {
    const by = doc.y;
    doc.font('Bold').fontSize(8.6).fillColor(C_DARK).text('•', rightX, by, { width: 8, lineBreak: false });
    doc.font('Reg').fontSize(8.6).fillColor(C_DARK).text(b, rightX + 10, by, { width: rightW - 10, lineGap: 1 });
    doc.y += 2;
  }

  doc.y = Math.max(doc.y, y0 + 10) + 3;
}

// ===== HEADER =====
doc.font('Bold').fontSize(16).fillColor(C_DARK).text('Коровяковский Иван Вячеславович', 40, doc.y);
doc.moveDown(0.2);
doc.font('Reg').fontSize(9).fillColor(C_MUTED).text(
  'Мужчина, 47 лет (родился 28 июня 1979)  ·  Армавир, готов к переезду: Краснодар, Москва, Ростов-на-Дону, Санкт-Петербург, готов к редким командировкам',
  { width: W }
);
doc.moveDown(0.25);
doc.font('Bold').fontSize(9.2).fillColor(C_DARK).text('+7 918 360-45-25', 40, doc.y, { continued: true });
doc.font('Reg').fontSize(8.5).fillColor(C_MUTED).text(' (предпочитаемый способ связи)   ·   ', { continued: true });
doc.font('Bold').fontSize(9.2).fillColor(C_ACCENT).text('ocpstealth@mail.ru', { continued: true });
doc.font('Reg').fontSize(8.5).fillColor(C_MUTED).text('   ·   github.com/StealthLe/PO-portfolio');

doc.moveDown(0.7);

// ===== TARGET ROLE BOX =====
const boxY = doc.y;
doc.rect(40, boxY, W, 64).fill(C_BG);
doc.font('Bold').fontSize(12).fillColor(C_DARK).text(
  'Product Owner / Менеджер продукта (финтех, банки, цифровые сервисы)',
  50, boxY + 8, { width: W - 20 }
);
doc.font('Bold').fontSize(11).fillColor(C_ACCENT).text('350 000 ₽ на руки', 50, doc.y + 2, { continued: true });
doc.font('Reg').fontSize(8.5).fillColor(C_MUTED).text('  (обсуждается по итогам интервью и объёму зоны ответственности)', { continued: false });
doc.font('Reg').fontSize(8.5).fillColor(C_DARK).text(
  'Специализации: Менеджер продукта (PO / PM), Руководитель проектов, Аналитик, Операционный директор (COO)   ·   Полная занятость   ·   Удалённо / гибрид / офис',
  50, doc.y + 3, { width: W - 20 }
);
doc.y = boxY + 70;

// ===== EXPERIENCE =====
sectionTitle('Опыт работы — 22 года 1 месяц');

const experiences = [
  {
    period: 'Фев 2017 — н.в.',
    duration: '9 лет 11 мес',
    company: 'Банк ВТБ (www.vtbcareer.com)',
    meta: 'Москва · Финансовый сектор · Банк',
    role: 'Директор операционного офиса (Product Ownership процессов и операционной модели ДО)',
    bullets: [
      'Реинжиниринг операционной модели отделения — проект полного цикла: AS-IS диагностика → перестройка маршрутов клиента и нагрузки → TO-BE → внедрение → контроль. Результат: 20 → 4 FTE без потери качества сервиса; офис 40-й из 63 → топ-15 за 2 месяца; регулярные премии за результат.',
      'Продуктовая проработка клиентопотока (К3, модельные журналы 2 дня / 52 талона: ожидание mean 14,5 / p90 40 / max 54 мин, отток 9,6%, бумажное подписание 27,7%): спроектировал CJM AS-IS → TO-BE (BPMN 2.0), 5 решений, бэклог RICE/MoSCoW, User Stories + Gherkin AC (152-ФЗ, 63-ФЗ, банковская тайна) и критерии пилота Go/No-Go (расчётный эффект ~2–2,5 ч/день до пилота).',
      'Сводная KPI-отчётность (14 показателей): сбор, сверка, защита перед руководством, автоматизация рутинных сверок (monitoring & control, data quality).',
      'Стейкхолдеры: продажи, кредитный конвейер, комплаенс/блокировки (115-ФЗ), жалобы — синхронизация контуров, эскалации, регламенты и критерии качества. Подбор, обучение, наставничество команды; change management.',
    ],
  },
  {
    period: 'Июн 2015 — н.в.',
    duration: 'параллельно, свой бизнес',
    company: '«ФитАтлетик» (ИП, fitatletic.ru)',
    meta: 'Новокубанск · Сервисный бизнес · B2C / B2B2C',
    role: 'Владелец продукта и P&L (Product Owner, кейс К2)',
    bullets: [
      'Запустил локальный сервисный бизнес с нуля (тренажёрный зал с персональными тренировками; осознанный отказ от групповых программ): запуск за 3 мес, бюджет 2,8 млн ₽; в 2018 — переезд и расширение (1,5 млн ₽).',
      'Спроектировал тарифную сетку по временным окнам (1 200–1 800 ₽/мес, скидки за срок 10/20/30%, ПТ 8 000 ₽/мес, парные 12 000 ₽/мес, B2B2C от 10 чел. −15%, перехват −15%, «Приведи друга» 10 дней); сайт поддерживаю самостоятельно.',
      'Выстроил загрузку и удержание: средняя загрузка 70% (вечер 100%, обед 40%); выручка 100 → 400+ тыс. ₽/мес, выход на себестоимость (~200 тыс. ₽/мес) на 6-м мес, прибыль со 2-го года (на новой точке — с 3-го). Расчётная unit-модель: Blended ARPU 1 400–2 000 ₽/мес, маржа 55–60%, LTV/CAC = 2.6×–10.0×, CAC Payback 0–2 мес.',
    ],
  },
  {
    period: '2018 — н.в.',
    duration: '8 лет (2-й срок)',
    company: 'Совет Новокубанского городского поселения',
    meta: 'Представительный финансовый контур · Публичный бюджет ~0,5 млрд ₽',
    role: 'Председатель комитета по бюджету и налогам (Financial Product Ownership, кейс К5)',
    bullets: [
      'Владею годовым бюджетом (~0,5 млрд ₽) в представительном и контрольном контуре (не CFO и не глава администрации; контроль исполнения возложен на комитет в финальной редакции).',
      'Управляю бэклогом 12 программ (91,1% расходов-2027; 543,2 млн ₽ при доходах 538,7 млн ₽), приоритизацией MoSCoW/RICE, сессионными итерациями-2026 (478,5 → 498,1 млн ₽), план/факт-контролем и приёмкой отчёта; до голосования выявил 8 несводок спецификации (R1–R8).',
      'Документированные результаты (публичные данные 2025–2027): дефицит снижен на 83,4% (27,1 → 4,5 млн ₽), собств. доходы 51,0%, долг 38,0 млн ₽ КО-only (погашение бюдж. кредитов 5,0 млн ₽, servicing 0,8% расходов, гарантии = 0), ФКГС «Бароновский парк» 158,0 млн ₽, ГНС→ОСК 59,5 млн ₽, обратные МБТ +12,8% (19,4 млн ₽).',
    ],
  },
  {
    period: 'Янв 2016 — Авг 2016',
    duration: '8 мес',
    company: 'ООО «Домашние Деньги»',
    meta: 'Армавир · Финансовый сектор · Банк',
    role: 'Руководитель направления выездного взыскания',
    bullets: [
      'Rollout стандартов продаж и взыскания на филиальную сеть: регламенты, маршруты, обучение (тиражирование / change management).',
      'Воронка привлечения: конверсии, промо; организация сбора просрочки (операционный дизайн, risk).',
    ],
  },
  {
    period: 'Май 2010 — Янв 2015',
    duration: '4 года 9 мес',
    company: 'ЗАО «Национальный Банк ТРАСТ» (www.trust.ru)',
    meta: 'Россия · Финансовый сектор · Банк',
    role: 'Управляющий директор',
    bullets: [
      'Продукты и проекты открытия дополнительных точек с нуля: инициация → запуск → тиражирование процессов (scope / сроки / бюджет, подрядчики).',
      'Стратегия направлений, анализ рынка, KPI; рост сегмента присутствия и объёмов продаж.',
    ],
  },
  {
    period: 'Апр 2007 — Май 2010',
    duration: '3 года 2 мес',
    company: 'ЗАО «Национальный Банк ТРАСТ» (www.trust.ru)',
    meta: 'Россия · Финансовый сектор · Банк',
    role: 'Руководитель отдела развития малого бизнеса',
    bullets: [
      'Кредитование малого бизнеса: анализ предприятий, VIP-переговоры, контроль кредитного портфеля (risk management); клиентская база с нуля, выполнение планов.',
    ],
  },
  {
    period: 'Сен 2004 — Апр 2007',
    duration: '2 года 8 мес',
    company: 'ООО «Маркет»',
    meta: 'Розничная торговля · Розничная сеть (электроника, бытовая техника)',
    role: 'Управляющий направлением',
    bullets: [
      'Управление кустом 8 филиалов: открытие с нуля, стандартизация, контроль (program management де-факто); команда 100+ включая руководителей подразделений; мотивация по результатам (ФОТ); магазин 800+ м².',
    ],
  },
  {
    period: 'Авг 2003 — Сен 2004',
    duration: '1 год 2 мес',
    company: 'ООО «Контраст»',
    meta: 'Электроника, бытовая техника · Розничная торговля',
    role: 'Руководитель продаж',
    bullets: [
      'Стратегическое планирование сбыта и закупок, анализ рынка, организация команды.',
    ],
  },
];

for (const exp of experiences) drawExperience(exp);

// ===== SKILLS =====
sectionTitle('Ключевые навыки');

function drawSkillRow(level, items) {
  ensureSpace(36);
  const y0 = doc.y;
  doc.font('Bold').fontSize(8.8).fillColor(C_ACCENT).text(level, 40, y0, { width: 96 });
  doc.font('Reg').fontSize(8.7).fillColor(C_DARK).text(items, 140, y0, { width: W - 100, lineGap: 1.5 });
  doc.y = Math.max(doc.y, y0 + 14) + 4;
}

drawSkillRow(
  'Продвинутый',
  'Product Ownership / Product Management · Financial Product Ownership · Product Backlog / User Stories / Acceptance Criteria (Gherkin/BDD) · Приоритизация RICE / MoSCoW · Roadmap / OKR · CJM (AS-IS → TO-BE) / BPMN 2.0 · Unit-экономика (LTV/CAC) / тарифное моделирование · Stakeholder Management · Quality Gates / приёмка / UAT · Risk Management (RAID) · Change Management / Rollout · KPI / отчётность перед руководством · команда 100+ / подбор / обучение · переговоры · MS Excel'
);
drawSkillRow(
  'Средний',
  'SQL (JOIN, агрегации, оконные функции) · Python (обработка данных, расчёты A/B) · Kaiten / Jira / Confluence (Epic → Story → Sprint, WIP, Burndown) · Miro / Draw.io · Agile / Scrum / Waterfall / Hybrid · AI/LLM-инструменты (Qwen, GigaChat) — как прикладной рабочий инструмент для постановки задач и проверки результата · API/REST · SDLC / релизный цикл'
);
drawSkillRow(
  'Базовый',
  'Power BI / дашборды · A/B-тестирование (методология, Python/SQL, в плане развития на живом трафике) · CAPEX / OPEX · MS Project / Gantt / WBS · Product Discovery (JTBD, OST, Mom Test)'
);

// ===== ABOUT ME =====
sectionTitle('Обо мне');

const aboutParas = [
  '22+ года управленческого опыта, 16+ лет в банковской сфере (директор операционного офиса, управляющий директор, руководитель отдела развития малого бизнеса), собственный действующий бизнес и 8 лет в роли председателя комитета по бюджету и налогам (годовой бюджет ~0,5 млрд ₽). Знаю банковскую операционку изнутри: клиентопоток, продажи, кредитный конвейер, РКО/ПДС, комплаенс (115-ФЗ, 152-ФЗ, 63-ФЗ), блокировки/жалобы и сводная отчётность.',
  'Перевожу бизнес-задачи и проблемы пользователей в понятный бэклог, User Stories, Acceptance Criteria, Roadmap и измеримые гейты качества. AI-инструменты использую практикой как рабочий инструмент (без соавторства): в портфельном AI-MVP FAQ-бот банка «Заречный» (К4, github.com/StealthLe/case1-faq-bot) лично сформулировал требования, собрал детерминированную архитектуру строго по KB (26 статей, без LLM в MVP), провёл итерации v1.0 → v1.4 и принял MVP по фактическим замерам (сет40 = 49.88/50, мусор 10/10, 0 критических ошибок, 1.95 ms; формальный PASS не заявляю — моя слепая проверка не проводилась).',
  'Честные границы: основная специализация — банковские, финансовые и сервисные продукты (P&L, тарифы, удержание, клиентский путь, бюджетирование и контроль исполнения, требования, приёмка). В промышленных цифровых продуктах с DAU/MAU и онлайн A/B-тестами на живом трафике пока не работал — это моя зона ближайшего развития; фреймворки Discovery (JTBD, OST, Mom Test), OKR/Roadmap, PRD+C4+SQL и дизайн A/B-экспериментов (seed = 42) оформлены в синтетических метод-демо артефактах портфолио. Сертификаты не заявляю.',
];

for (const p of aboutParas) {
  ensureSpace(40);
  doc.font('Reg').fontSize(8.8).fillColor(C_DARK).text(p, 40, doc.y, { width: W, lineGap: 1.5 });
  doc.moveDown(0.35);
}

// ===== EDUCATION =====
sectionTitle('Образование');

drawExperience({
  period: '2003',
  duration: 'Высшее',
  company: 'Российский государственный торгово-экономический университет (РГТЭУ), Москва',
  meta: null,
  role: 'Факультет экономики и управления · Менеджмент (Менеджмент организации)',
  bullets: [],
});

drawExperience({
  period: '2027',
  duration: 'Переподготовка',
  company: 'НАДПО',
  meta: null,
  role: 'Профессиональная переподготовка · Психоанализ / психологическое консультирование',
  bullets: [],
});

// ===== COURSES (only actually completed credentials; foreign PO-courses are added after completion) =====
sectionTitle('Повышение квалификации, курсы');

drawExperience({
  period: '2027',
  duration: 'Переподготовка',
  company: 'НАДПО',
  meta: null,
  role: 'Профессиональная переподготовка · Психоанализ / психологическое консультирование',
  bullets: [],
});

// ===== LANGUAGES & ADDITIONAL =====
sectionTitle('Языки и дополнительная информация');

ensureSpace(48);
doc.font('Bold').fontSize(8.8).fillColor(C_DARK).text('Языки: ', 40, doc.y, { continued: true });
doc.font('Reg').fontSize(8.8).fillColor(C_DARK).text('Русский — родной  ·  Английский — B2 (Средне-продвинутый: техдокументация, спецификации, профессиональные курсы).');
doc.moveDown(0.25);
doc.font('Bold').fontSize(8.8).fillColor(C_DARK).text('Гражданство и права: ', 40, doc.y, { continued: true });
doc.font('Reg').fontSize(8.8).fillColor(C_DARK).text('Россия (разрешение на работу: Россия)  ·  Права категории B, собственный автомобиль.');
doc.moveDown(0.25);
doc.font('Bold').fontSize(8.8).fillColor(C_DARK).text('Портфолио: ', 40, doc.y, { continued: true });
doc.font('Reg').fontSize(8.8).fillColor(C_ACCENT).text('https://github.com/StealthLe/PO-portfolio', { continued: true });
doc.font('Reg').fontSize(8.8).fillColor(C_MUTED).text(' (кейсы К1–К5, 7 презентаций PO с глоссарием, 5 рабочих артефактов, 17 PDF)');

// ===== PAGE FOOTERS =====
const range = doc.bufferedPageRange();
for (let i = range.start; i < range.start + range.count; i++) {
  doc.switchToPage(i);
  const oldBottom = doc.page.margins.bottom;
  doc.page.margins.bottom = 0;
  doc.font('Reg').fontSize(7.5).fillColor(C_MUTED).text(
    `Коровяковский Иван Вячеславович · Product Owner / Менеджер продукта (финтех)   |   Стр. ${i + 1} из ${range.count}`,
    40,
    doc.page.height - 26,
    { width: W, align: 'right', lineBreak: false }
  );
  doc.page.margins.bottom = oldBottom;
}

doc.end();
console.log('written', outPath);
