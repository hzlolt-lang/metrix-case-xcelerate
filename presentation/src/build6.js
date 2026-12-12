const pptxgen = require("pptxgenjs");
const fs = require("fs");
const { applyTheme } = require("/root/.claude/skills/synced/cc97ad95-cee1-4f80-9d44-3685d36b4163_042de1fa-cd96-4d06-8e42-26600d8c8348/pptx/scripts/apply_theme.js");
const assets = require("./assets3.js");
const slides4 = require("./slides6.js");
const D = JSON.parse(fs.readFileSync(__dirname + "/data.json", "utf8"));
const A = __dirname + "/assets3/";
const LINK = "https://drive.google.com/file/d/1i9NMlxyeDZavUf76CMTvFZ9DaT2dSMrP/view";

const FONT = "Montserrat";
const THEME = { name: "Metrix Blue", headFontFace: FONT, bodyFontFace: FONT,
  colors: { dk1: "0F172A", lt1: "FFFFFF", dk2: "475569", lt2: "F5F8FF", accent1: "2563EB", accent2: "0EA5E9", accent3: "E0464A", accent4: "1E3A8A", accent5: "60A5FA", accent6: "BFDBFE", hlink: "2563EB", folHlink: "60A5FA" } };
const X = THEME.colors;
const NAVY = "0B1F4B", PALE = "DBEAFE", MUTED = "64748B";
const W = 13.333, M = 0.6;

(async () => {
  const IC = await assets();
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = "Куда поставить товар и сколько он продаст. Кейс metrix";
  pres.author = "Команда compassion"; pres.company = "XCELERATE 2026"; pres.subject = "Решение кейса metrix";
  pres.theme = { headFontFace: FONT, bodyFontFace: FONT };
  const C = pres.SchemeColor;

  const titlePh = (y, size) => ({ placeholder: { options: { name: "title", type: "title", x: M, y, w: W - 2 * M, h: 0.9, fontSize: size, bold: true, color: C.text1, valign: "middle", align: "left", margin: 0 }, text: "" } });
  pres.defineSlideMaster({ title: "Dark", background: { path: A + "bg_dark.png" } });
  pres.defineSlideMaster({ title: "Content", background: { path: A + "bg_light.png" }, slideNumber: { x: 12.45, y: 6.95, w: 0.5, h: 0.3, fontSize: 9, color: MUTED, align: "right" }, objects: [titlePh(0.4, 28)] });
  pres.defineSlideMaster({ title: "Steps", background: { path: A + "bg_steps.png" }, slideNumber: { x: 12.45, y: 6.95, w: 0.5, h: 0.3, fontSize: 9, color: MUTED, align: "right" }, objects: [titlePh(0.4, 28)] });
  pres.defineSlideMaster({ title: "Code", background: { color: C.background1 }, slideNumber: { x: 12.45, y: 7.05, w: 0.5, h: 0.3, fontSize: 9, color: MUTED, align: "right" },
    objects: [{ placeholder: { options: { name: "title", type: "title", x: M, y: 0.25, w: W - 2 * M, h: 0.55, fontSize: 18, bold: true, color: C.text1, valign: "middle", align: "left", margin: 0 }, text: "" } }] });

  let G = 0, U = 0;
  const grp = () => ++G;
  const nm = (g, k = "anim") => `${k}_${g}_${++U}`;
  const sh = (o = 0.1, b = 18, off = 6) => ({ type: "outer", color: "0F2A6B", opacity: o, blur: b, offset: off, angle: 90 });
  const T = (s, text, o) => s.addText(text, { margin: 0, isTextBox: true, fontFace: FONT, ...o });
  const box = (s, x, y, w, h, o = {}) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: o.r ?? 0.14, fill: { color: o.fill || C.background1, transparency: o.tr || 0 }, line: o.line ? { color: o.line, width: o.lw || 1 } : { type: "none" }, shadow: o.noShadow ? undefined : sh(o.so ?? 0.1), objectName: o.name });
  const icon = (s, key, x, y, d, name) => s.addImage({ data: IC[key], x, y, w: d, h: d, objectName: name });
  let NOTE = null; // [заголовок, текст] пояснения для следующего слайда
  function source(s, text) {
    const [lead, body] = NOTE || ["Источник:", text]; NOTE = null;
    const g = grp(), h = 0.46, y = 6.74;
    box(s, M, y, 12.13, h, { fill: PALE, r: 0.2, noShadow: true, name: nm(g) });
    icon(s, "FaLightbulb_b", M + 0.16, y + h / 2 - 0.13, 0.26, nm(g));
    T(s, [{ text: lead + " ", options: { bold: true, color: C.accent1 } }, { text: body, options: { color: C.text1 } }], { x: M + 0.55, y, w: 11.45, h, fontSize: 11, valign: "middle", objectName: nm(g) });
  }
  const note = (lead, body) => { NOTE = [lead, body]; };
  const chartBase = { catAxisLabelFontFace: FONT, valAxisLabelFontFace: FONT, dataLabelFontFace: FONT, legendFontFace: FONT, titleFontFace: FONT,
    catAxisLabelColor: X.dk2, dataLabelColor: X.dk1, catAxisLabelFontSize: 12, dataLabelFontSize: 12, titleFontSize: 13, titleColor: X.dk1,
    valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" }, showValue: true };
  const v3d = { bar3DShape: "box", v3DRotX: 12, v3DRotY: 18, v3DPerspective: 20, v3DRAngAx: true, barGapDepthPct: 70 };
  const content = (title, master = "Content") => { G = 0; const s = pres.addSlide({ masterName: master, sectionTitle: SEC }); s.addText(title, { placeholder: "title" }); return s; };
  const SEC = "Защита";
  pres.addSection({ title: SEC });

  const S4 = slides4({ pres, C, X, NAVY, PALE, MUTED, W, M, grp, nm, sh, T, box, icon, source, chartBase, v3d, content, SEC, IC, A, setG: (v) => { G = v; } });
  const TEAL = "14B8A6", AMBER = "F59E0B", CORAL = "F97366", VIOLET = "8B5CF6", TEAL_D = "0F766E";

  // 1. Титул
  S4[1]();

  // 2. Итог
  {
    const s = content("Что мы сделали");
    [["1,60", "ошибка прогноза", "у базового решения 2,56", TEAL], ["450", "новых постановок", "до 15 на каждого ТП", C.accent1], ["81%", "от лучшего возможного плана", "проверено на известных ответах", "C2780B"]].forEach(([n, h, t, c], i) => {
      const g = grp(), x = M + i * 4.1;
      box(s, x, 1.45, 3.9, 2.25, { fill: i ? C.background1 : NAVY, r: 0.2, so: i ? 0.1 : 0.25, name: nm(g) });
      T(s, n, { x: x + 0.35, y: 1.6, w: 3.3, h: 1.05, fontSize: 54, bold: true, color: i ? c : "5EEAD4", valign: "middle", objectName: nm(g) });
      T(s, [{ text: h, options: { bold: true, breakLine: true } }, { text: t, options: { fontSize: 11.5 } }], { x: x + 0.35, y: 2.7, w: 3.3, h: 0.85, fontSize: 14, color: i ? NAVY : C.background1, valign: "top", objectName: nm(g) });
    });
    const files = [["FaChartLine", "forecast.csv", "сколько продаст товар в 4 000 новых парах"], ["FaLayerGroup", "categories.csv", "6 групп точек по каждому товару и сети отдельно"],
      ["FaTruck", "plan.csv", "что поставить, что уже стоит и куда не возить"], ["FaCode", "solve.py", "одна команда, около 25 секунд, одинаковый результат"]];
    const cols = [TEAL, C.accent1, AMBER, VIOLET];
    files.forEach(([ic, h, t], i) => {
      const g = grp(), x = M + i * 3.07;
      box(s, x, 3.95, 2.88, 2.2, { r: 0.18, name: nm(g) });
      s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: 4.2, w: 0.66, h: 0.66, fill: { color: cols[i] }, line: { type: "none" }, objectName: nm(g) });
      icon(s, ic, x + 0.46, 4.36, 0.34, nm(g));
      T(s, h, { x: x + 0.3, y: 5.0, w: 2.4, h: 0.38, fontSize: 15, bold: true, color: NAVY, objectName: nm(g) });
      T(s, t, { x: x + 0.3, y: 5.38, w: 2.4, h: 0.7, fontSize: 11.5, color: X.dk2, valign: "top", objectName: nm(g) });
    });
    note("Что значит 1,60:", "в среднем прогноз отличается от факта в 1,6 раза. Идеал 1,0 недостижим: точки заказывают партиями раз в 1–3 недели.");
    source(s);
    s.addNotes("Сразу главное. Прогноз ошибается в 1,6 раза, базовое решение в 2,56. Сдаём три файла: прогноз, категории точек и план для каждого ТП, 450 новых постановок. Код запускается одной командой. (~35 сек)");
  }

  // 3. Ловушки (дизайн из прошлой версии)
  {
    const s = content("Нашли и исправили ловушки в данных");
    let g = grp();
    s.addImage({ path: A + "shelf_frame.png", x: M, y: 1.35, w: 3.9, h: 5.0, objectName: nm(g, "anim") });
    s.addImage({ path: A + "shelf_r1.png", x: M, y: 1.35, w: 3.9, h: 5.0, objectName: nm(g, "flyL") });
    s.addImage({ path: A + "shelf_r2.png", x: M, y: 1.35, w: 3.9, h: 5.0, objectName: nm(g, "flyR") });
    s.addImage({ path: A + "shelf_r3.png", x: M, y: 1.35, w: 3.9, h: 5.0, objectName: nm(g, "flyT") });
    const cols = [["Исправили", X.accent3, [["FaCopy", "Повторы", "2 854 строки записаны дважды, с тем же номером документа. Удалили."], ["FaCalculator", "Неверные штуки", "5 694 строки не сходятся с суммой. Пересчитали."], ["FaFileCircleExclamation", "Месячный файл", "Содержит те же ошибки. Считаем по исходным отгрузкам."]]],
      ["Учли", X.accent1, [["FaRotateLeft", "Возвраты", "2 224 строки с минусом. Не считаем продажей."], ["FaStore", "Новые точки", "90 точек без даты открытия. Возраст берём по первой отгрузке."], ["FaBan", "Тихие точки", "47 точек перестали заказывать. Туда не ставим."]]]];
    cols.forEach(([head, col, rows], ci) => {
      const x = 4.85 + ci * 4.0;
      g = grp();
      T(s, head, { x, y: 1.45, w: 3.7, h: 0.45, fontSize: 18, bold: true, color: col, objectName: nm(g) });
      rows.forEach(([ic, h, t], ri) => {
        const y = 2.0 + ri * 1.5; g = grp();
        box(s, x, y, 3.75, 1.32, { r: 0.14, so: 0.08, name: nm(g) });
        icon(s, ic + (ci ? "_b" : "_r"), x + 0.25, y + 0.3, 0.38, nm(g));
        T(s, h, { x: x + 0.85, y: y + 0.18, w: 2.75, h: 0.38, fontSize: 14, bold: true, color: C.text1, objectName: nm(g) });
        T(s, t, { x: x + 0.85, y: y + 0.55, w: 2.75, h: 0.7, fontSize: 11.5, color: X.dk2, valign: "top", objectName: nm(g) });
      });
    });
    note("Почему не месячный файл:", "в нём та же сумма штук (24 434 147), что в исходном файле вместе с повторами.");
    source(s);
    s.addNotes("Сначала разбирались с данными. Нашли повторы и строки, где штуки не сходятся с суммой. Самое неприятное: месячный файл для быстрого старта уже содержит эти ошибки, поэтому считали всё по исходным отгрузкам. Внешние данные не брали: адресов точек нет. (~40 сек)");
  }

  // 4. Перекос 2,2
  note("Почему учим на новых постановках:", "только у этих 2 000 пар известно, сколько продаёт именно новая постановка.");
  S4[5]();

  // 5. Как работает прогноз
  {
    const s = content("Как работает прогноз", "Steps");
    const cols = [C.accent1, TEAL, AMBER, VIOLET];
    const st = [["FaTableList", "Что знаем о паре", "Тип, площадь и район точки. Во сколько раз она продаёт больше обычной точки своего типа. Берёт ли она похожие товары."],
      ["FaSitemap", "Модель LightGBM", "Много простых правил «если… то…». Каждое следующее исправляет ошибки предыдущих."],
      ["FaFlask", "Честная проверка", "2 000 пар делим на 5 частей по точкам. Учим на четырёх, проверяем на пятой, которую модель не видела."],
      ["FaBuilding", "Сети отдельно", "Для сетей свой простой расчёт: примеров мало, модель их занижала."]];
    st.forEach(([ic, h, t], i) => {
      const x = M + 0.1 + i * 3.05, y = i % 2 ? 2.55 : 1.45, g = grp();
      box(s, x, y, 2.75, 3.3, { r: 0.2, so: 0.28, name: nm(g) });
      s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.3, w: 0.85, h: 0.85, fill: { color: cols[i] }, line: { type: "none" }, shadow: sh(0.25, 10, 4), objectName: nm(g) });
      icon(s, ic, x + 0.53, y + 0.53, 0.4, nm(g));
      T(s, "Шаг " + (i + 1), { x: x + 1.4, y: y + 0.45, w: 1.2, h: 0.5, fontSize: 12, bold: true, color: cols[i], align: "right", objectName: nm(g) });
      T(s, h, { x: x + 0.3, y: y + 1.4, w: 2.25, h: 0.45, fontSize: 16, bold: true, color: NAVY, objectName: nm(g) });
      T(s, t, { x: x + 0.3, y: y + 1.88, w: 2.2, h: 1.3, fontSize: 12, color: X.dk2, valign: "top", objectName: nm(g) });
    });
    note("Почему LightGBM:", "хорошо работает с таблицами и каждый раз даёт одинаковый результат. CatBoost и другие пробовали: точнее не стало.");
    source(s);
    s.addNotes("Для каждой пары собираем, что знаем о точке и товаре. Модель LightGBM — это много простых правил «если… то…», каждое исправляет ошибки предыдущих. Проверяли честно: на точках, которых модель не видела. Сети считаем отдельно. (~35 сек)");
  }

  // 6. Результат
  note("Без модели:", "обычные продажи товара в точках этого типа, умножить на силу точки, разделить на 2,2. Это даёт 1,88, модель точнее.");
  S4[7]();
  // 7. Похожие точки
  note("Где это видно:", "в файле similarity_by_sku.csv по каждому из 40 товаров показано, помогают похожие магазины или мешают.");
  S4[6]();
  // 8. Категории
  note("Список test_pairs не используем:", "категории посчитаны по прогнозу для всех 120 000 пар, не больше 7 значений на товар (6 групп + сети).");
  S4[8]();
  // 9. Сети
  note("Почему в плане много сетей:", "сети берут большими партиями, поэтому 283 из 450 постановок там. Начинать лучше с пробной партии.");
  S4[9]();
  // 10. План
  note("Как проверили «не возить»:", "по данным до конца августа из отмеченных нами пар потом снова заказали 16%, у правила «10 недель» — 26%.");
  S4[10]();
  // 11. Ограничения
  S4[11]();
  // 12. Как пользоваться
  S4[12]();

  // ---------- Приложение ----------
  const APP = "Приложение";
  pres.addSection({ title: APP });
  {
    G = 0; const s = pres.addSlide({ masterName: "Dark", sectionTitle: APP });
    const g = grp();
    T(s, "Приложение", { x: M, y: 2.3, w: 6, h: 0.4, fontSize: 14, bold: true, color: "93C5FD", objectName: nm(g) });
    T(s, "Код и файлы решения", { x: M, y: 2.75, w: 12, h: 1.0, fontSize: 38, bold: true, color: C.background1, objectName: nm(g) });
    T(s, "Как запустить · полные файлы ответа · method.md · образцы categories.csv, forecast.csv, plan.csv · README · requirements.txt · features.py · solve.py", { x: M, y: 3.9, w: 11.5, h: 0.8, fontSize: 14, color: "C7D7F5" });
  }
  const appSlide = (title) => { const s = pres.addSlide({ masterName: "Content", sectionTitle: APP }); s.addText(title, { placeholder: "title" }); return s; };
  {
    const s = appSlide("Как запустить и что получится");
    box(s, M, 1.45, 5.95, 5.0);
    T(s, [{ text: "Запуск, около 30 секунд", options: { bold: true, fontSize: 17, color: C.text1, breakLine: true } }, { text: " ", options: { breakLine: true } },
      { text: "1. Python 3.13\n2. pip install -r requirements.txt\n3. python solve.py\n\nПуть к данным задаётся переменной DATA в начале solve.py.\nLightGBM: seed фиксирован, deterministic=True, num_threads=2. Два запуска подряд дают одинаковые файлы.", options: { fontSize: 13, color: X.dk2 } }],
      { x: M + 0.35, y: 1.75, w: 5.3, h: 4.5, valign: "top" });
    box(s, 6.78, 1.45, 5.95, 5.0);
    T(s, [{ text: "Результат: папка submission/", options: { bold: true, fontSize: 17, color: C.text1, breakLine: true } }, { text: " ", options: { breakLine: true } },
      { text: "categories.csv: 120 000 строк, категории A–F и KA\nforecast.csv: 4 000 пар из test_pairs\nplan.csv: current, new (до 15 на ТП), do_not_sell, колонка reason\nmethod.md: описание метода\nreport.md: все цифры для защиты\nsimilarity_by_sku.csv: где «похожие точки» работают", options: { fontSize: 13, color: X.dk2 } }],
      { x: 7.13, y: 1.75, w: 5.3, h: 4.5, valign: "top" });
  }
  {
    const s = appSlide("Полные файлы ответа");
    box(s, M, 1.45, W - 2 * M, 2.6);
    T(s, [{ text: "Google Drive: ", options: { bold: true, color: C.accent1 } }, { text: LINK || "[ссылка на архив с полными файлами]", options: { bold: true, color: C.text1 } }], { x: M + 0.35, y: 1.75, w: 11.4, h: 0.6, fontSize: 18 });
    T(s, "В архиве три полных файла: categories.csv (120 000 строк), forecast.csv (4 000 строк), plan.csv (47 050 строк). Дальше показаны их образцы и итоговые цифры.\n\nКод, файлы ответа и эта презентация также лежат на GitHub: github.com/hzlolt-lang/metrix-case-xcelerate", { x: M + 0.35, y: 2.5, w: 11.4, h: 1.2, fontSize: 14, color: X.dk2, valign: "top" });
  }
  D.method.forEach((paras, i) => {
    const s = pres.addSlide({ masterName: "Code", sectionTitle: APP });
    s.addText(`method.md (${i + 1}/${D.method.length})`, { placeholder: "title" });
    T(s, paras.map((p, j) => ({ text: p, options: { breakLine: j < paras.length - 1, paraSpaceAfter: 8 } })), { x: M, y: 0.95, w: W - 2 * M, h: 6.0, fontSize: 12.5, color: C.text1, valign: "top" });
  });
  const csvName = { categories: "categories.csv", forecast: "forecast.csv", plan: "plan.csv" };
  Object.entries(D.csv).forEach(([k, v]) => {
    const s = pres.addSlide({ masterName: "Code", sectionTitle: APP });
    s.addText(`${csvName[k]}: ${v.rows.toLocaleString("ru-RU")} строк (образец)`, { placeholder: "title" });
    const head = v.cols.map(c => ({ text: c, options: { bold: true, color: C.background1, fill: { color: NAVY } } }));
    const rows = [head, ...v.sample.map(r => r.map(c => ({ text: c, options: { color: C.text1 } })))];
    const colW = k === "plan" ? [0.7, 0.9, 0.7, 1.25, 0.9, 1.2, 1.0, 5.45] : v.cols.map(() => (W - 2 * M) / v.cols.length);
    s.addTable(rows, { x: M, y: 1.0, w: W - 2 * M, colW, fontSize: 10.5, fontFace: "Courier New", border: { type: "solid", pt: 0.5, color: X.accent6 }, rowH: 0.32 });
    let st = "";
    if (k === "categories") st = "Распределение: " + Object.entries(v.stats).map(([a, b]) => `${a}: ${b.toLocaleString("ru-RU")}`).join(", ");
    if (k === "forecast") st = `Прогноз, шт/мес: медиана ${v.stats["50%"]}, среднее ${v.stats.mean}, минимум ${v.stats.min}, максимум ${v.stats.max}`;
    if (k === "plan") st = "Итого: " + v.stats.map(r => `${r[0]}: ${r[1].toLocaleString("ru-RU")} строк, ${Math.round(r[2] / 1e6)} млн ₸`).join("; ");
    T(s, st + ". Полный файл по ссылке на слайде «Полные файлы ответа».", { x: M, y: 6.45, w: W - 2 * M, h: 0.5, fontSize: 11, color: X.dk2 });
  });
  // similarity_by_sku.csv — полностью, 2 слайда
  {
    const sim = fs.readFileSync("/home/claude/case/xcelerate-metrix-case/submission/similarity_by_sku.csv", "utf8").trim().split("\n").map((l) => { const r = []; let q = false, c = ""; for (const ch of l) { if (ch === '"') q = !q; else if (ch === "," && !q) { r.push(c); c = ""; } else c += ch; } r.push(c); return r; });
    const [hd, ...rows] = sim;
    [rows.slice(0, 20), rows.slice(20)].forEach((part, i) => {
      const s = pres.addSlide({ masterName: "Code", sectionTitle: APP });
      s.addText(`similarity_by_sku.csv (${i + 1}/2): где «похожие точки» помогают, ошибка в разах`, { placeholder: "title" });
      const head = hd.map((c) => ({ text: c, options: { bold: true, color: C.background1, fill: { color: NAVY } } }));
      s.addTable([head, ...part.map((r) => r.map((c) => ({ text: c, options: { color: C.text1 } })))], { x: M, y: 0.95, w: W - 2 * M, colW: [0.8, 3.9, 2.2, 1.4, 1.4, 1.4, 1.03], fontSize: 10, fontFace: "Courier New", border: { type: "solid", pt: 0.5, color: X.accent6 }, rowH: 0.28 });
    });
  }
  // report.md — полностью, по 34 строки на слайд
  {
    const rep = fs.readFileSync("/home/claude/case/xcelerate-metrix-case/submission/report.md", "utf8").replace(/\n+$/, "").split("\n");
    const n = Math.ceil(rep.length / 34);
    for (let i = 0; i < n; i++) {
      const s = pres.addSlide({ masterName: "Code", sectionTitle: APP });
      s.addText(`report.md (${i + 1}/${n})`, { placeholder: "title" });
      s.addShape(pres.shapes.RECTANGLE, { x: M - 0.1, y: 0.9, w: W - 2 * M + 0.2, h: 6.1, fill: { color: "F5F8FF" }, line: { type: "none" } });
      s.addText(rep.slice(i * 34, i * 34 + 34).join("\n") || " ", { x: M, y: 0.95, w: W - 2 * M, h: 6.0, fontSize: 9.5, fontFace: "Courier New", color: C.text1, valign: "top", margin: 0, isTextBox: true });
    }
  }
  Object.entries(D.code).forEach(([f, parts]) => parts.forEach((lines, i) => {
    const s = pres.addSlide({ masterName: "Code", sectionTitle: APP });
    s.addText(parts.length > 1 ? `${f} (${i + 1}/${parts.length})` : f, { placeholder: "title" });
    s.addShape(pres.shapes.RECTANGLE, { x: M - 0.1, y: 0.9, w: W - 2 * M + 0.2, h: 6.1, fill: { color: "F5F8FF" }, line: { type: "none" } });
    s.addText(lines.join("\n") || " ", { x: M, y: 0.95, w: W - 2 * M, h: 6.0, fontSize: 10, fontFace: "Courier New", color: C.text1, valign: "top", margin: 0, isTextBox: true });
  }));

  const out = __dirname + "/metrix_v6.pptx";
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log("ok");
})();
