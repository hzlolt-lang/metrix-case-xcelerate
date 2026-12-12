const pptxgen = require("pptxgenjs");
const fs = require("fs");
const { applyTheme } = require("/root/.claude/skills/synced/cc97ad95-cee1-4f80-9d44-3685d36b4163_042de1fa-cd96-4d06-8e42-26600d8c8348/pptx/scripts/apply_theme.js");
const assets = require("./assets3.js");
const slides4 = require("./slides4.js");
const D = JSON.parse(fs.readFileSync(__dirname + "/data.json", "utf8"));
const A = __dirname + "/assets3/";
const LINK = process.env.DRIVE_LINK || "";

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
  function source(s, text) {
    const g = grp();
    box(s, M, 6.78, 11.7, 0.42, { fill: PALE, r: 0.21, noShadow: true, name: nm(g) });
    icon(s, "FaCircleInfo_b", M + 0.14, 6.87, 0.24, nm(g));
    T(s, [{ text: "Источник: ", options: { bold: true, color: C.accent1 } }, { text, options: { color: C.text1 } }], { x: M + 0.5, y: 6.78, w: 11.1, h: 0.42, fontSize: 11, valign: "middle", objectName: nm(g) });
  }
  const chartBase = { catAxisLabelFontFace: FONT, valAxisLabelFontFace: FONT, dataLabelFontFace: FONT, legendFontFace: FONT, titleFontFace: FONT,
    catAxisLabelColor: X.dk2, dataLabelColor: X.dk1, catAxisLabelFontSize: 12, dataLabelFontSize: 12, titleFontSize: 13, titleColor: X.dk1,
    valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" }, showValue: true };
  const v3d = { bar3DShape: "box", v3DRotX: 12, v3DRotY: 18, v3DPerspective: 20, v3DRAngAx: true, barGapDepthPct: 70 };
  const content = (title, master = "Content") => { G = 0; const s = pres.addSlide({ masterName: master, sectionTitle: SEC }); s.addText(title, { placeholder: "title" }); return s; };
  const SEC = "Защита";
  pres.addSection({ title: SEC });

  const S4 = slides4({ pres, C, X, NAVY, PALE, MUTED, W, M, grp, nm, sh, T, box, icon, source, chartBase, v3d, content, SEC, IC, A, setG: (v) => { G = v; } });
  S4[1]();
  S4[2]();
  // ---------- 4. Ловушки + полка ----------
  {
    const s = content("Нашли и исправили ловушки в данных");
    let g = grp();
    s.addImage({ path: A + "shelf_frame.png", x: M, y: 1.35, w: 3.9, h: 5.0, objectName: nm(g, "anim") });
    s.addImage({ path: A + "shelf_r1.png", x: M, y: 1.35, w: 3.9, h: 5.0, objectName: nm(g, "flyL") });
    s.addImage({ path: A + "shelf_r2.png", x: M, y: 1.35, w: 3.9, h: 5.0, objectName: nm(g, "flyR") });
    s.addImage({ path: A + "shelf_r3.png", x: M, y: 1.35, w: 3.9, h: 5.0, objectName: nm(g, "flyT") });
    const cols = [["Исправили", X.accent3, [["FaCopy", "Повторы", "2 854 строки записаны дважды. Удалили."], ["FaCalculator", "Неверные штуки", "5 694 строки не сходятся с суммой. Пересчитали."], ["FaFileCircleExclamation", "Месячный файл", "Содержит те же ошибки. Считаем по исходным отгрузкам."]]],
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
    source(s, "сумма штук в shipments_monthly.csv (24 434 147) совпадает с суммой исходного файла вместе с повторами");
    s.addNotes("Сначала разбирались с данными. Нашли повторы и строки, где штуки не сходятся с суммой. Самое неприятное: месячный файл для быстрого старта уже содержит эти ошибки, поэтому считали всё по исходным отгрузкам. (~40 сек)");
  }

  S4[5]();
  S4[6]();
  S4[7]();
  S4[8]();
  S4[9]();
  S4[10]();
  S4[11]();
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
  Object.entries(D.code).forEach(([f, parts]) => parts.forEach((lines, i) => {
    const s = pres.addSlide({ masterName: "Code", sectionTitle: APP });
    s.addText(parts.length > 1 ? `${f} (${i + 1}/${parts.length})` : f, { placeholder: "title" });
    s.addShape(pres.shapes.RECTANGLE, { x: M - 0.1, y: 0.9, w: W - 2 * M + 0.2, h: 6.1, fill: { color: "F5F8FF" }, line: { type: "none" } });
    s.addText(lines.join("\n") || " ", { x: M, y: 0.95, w: W - 2 * M, h: 6.0, fontSize: 10, fontFace: "Courier New", color: C.text1, valign: "top", margin: 0, isTextBox: true });
  }));

  const out = __dirname + "/metrix_case_presentation.pptx";
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log("ok");
})();
