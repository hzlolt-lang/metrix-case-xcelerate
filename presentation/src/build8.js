// Презентация в стиле «тёмно-зелёный + кремовый + салатовый акцент»
const pptxgen = require("pptxgenjs");
const fs = require("fs");
const D = JSON.parse(fs.readFileSync(__dirname + "/data.json", "utf8"));
const SUB = "/home/claude/case/xcelerate-metrix-case/submission/";
const LINK = "https://drive.google.com/file/d/1ELDW0pbIor9P1HoqkuF44eeUA8ivxmGm/view";
const GH = "github.com/hzlolt-lang/metrix-case-xcelerate";

let F = "Manrope Deck"; const NUMF = "JB Mono Deck";
const DK = "0E2A22", DK2 = "15382E", DKL = "2D5A4C", CREAM = "F4F1EA", WHITE = "FFFFFF", LINE = "E3DED3";
const INK = "0E2A22", MUTED = "6B7C74", MUTED_D = "A9BDB4", LIME = "D4F542", LIME_D = "6E8A00";
const CORAL = "F26B5B", BLUE = "2F5DA8", TEAL = "23A68F", ORANGE = "F5A23B";
const W = 13.333, M = 0.6;

(async () => {
const IC = await require("./assets3.js")();
function mkPres() {
const p = new pptxgen();
p.layout = "LAYOUT_WIDE";
p.title = "Куда поставить товар и сколько он продаст. Кейс metrix";
p.author = "Команда compassion"; p.company = "XCELERATE 2026"; p.subject = "Решение кейса metrix";
p.theme = { headFontFace: F, bodyFontFace: F };
const num = { x: 12.35, y: 7.02, w: 0.6, h: 0.3, fontSize: 9, align: "right", fontFace: F };
p.defineSlideMaster({ title: "Dark", background: { color: DK }, slideNumber: { ...num, color: MUTED_D } });
p.defineSlideMaster({ title: "Light", background: { color: CREAM }, slideNumber: { ...num, color: MUTED } });

p.defineSlideMaster({ title: "Plain", background: { color: DK } });
return p;
}
let pres = mkPres();
const T = (s, text, o) => {
  const isNum = typeof text === "string" && /^[\d,.%+≈→↓−-]+$/.test(text) && (o.fontSize || 0) >= 20 && F !== "Arial";
  return s.addText(text, { margin: 0, isTextBox: true, fontFace: isNum ? NUMF : F, valign: "top", ...o });
};
let SEC = "Защита";
const TITLES = ["Титульный слайд. Куда поставить товар"];
function slide(dark, n, label, title, sub) {
  TITLES.push(title);
  const s = pres.addSlide({ masterName: dark ? "Dark" : "Light", sectionTitle: SEC });
  s.dark = dark;
  T(s, [{ text: n + "   ", options: { color: dark ? LIME : LIME_D } }, { text: label.toUpperCase(), options: { color: dark ? MUTED_D : MUTED } }], { x: M, y: 0.42, w: 9, h: 0.3, fontSize: 10, bold: true, charSpacing: 1 });
  T(s, title, { x: M, y: 0.78, w: W - 2 * M, h: 0.95, fontSize: 30, bold: true, color: dark ? WHITE : INK, valign: "middle" });
  if (sub) T(s, sub, { x: M, y: 1.72, w: 11.5, h: 0.35, fontSize: 12.5, color: dark ? MUTED_D : MUTED });
  return s;
}
// карточка: kind = "light" | "dark" | "ghost" (тёмная на тёмном)
function card(s, x, y, w, h, kind = "light", fill) {
  const o = { light: { fill: WHITE, line: LINE }, dark: { fill: DK, line: DK }, ghost: { fill: DK2, line: DKL } }[kind];
  const ln = fill || o.line, fl = fill || o.fill;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.16, fill: { color: fl }, line: ln === fl ? { type: "none" } : { color: ln, width: 0.75 } });
}
// нижняя полоса-пояснение
function note(s, lead, body) {
  const y = 6.62, h = 0.56;
  card(s, M, y, W - 2 * M, h, s.dark ? "ghost" : "dark");
  T(s, [{ text: lead + "  ", options: { bold: true, color: LIME } }, { text: body, options: { color: WHITE } }], { x: M + 0.3, y, w: W - 2 * M - 0.6, h, fontSize: 11.5, valign: "middle" });
}
const pill = (s, x, y, w, text, fill, color) => {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.36, rectRadius: 0.18, fill: { color: fill }, line: { color: fill } });
  T(s, text, { x, y, w, h: 0.36, fontSize: 10.5, bold: true, color, align: "center", valign: "middle" });
};
const hbar = (s, x, y, w, h, color, back) => {
  if (back) s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: back, h, rectRadius: h / 2, fill: { color: "E9E5DC" }, line: { color: "E9E5DC" } });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: Math.max(w, h), h, rectRadius: h / 2, fill: { color }, line: { color } });
};
const ru = (v) => String(v).replace(".", ",");

pres.addSection({ title: SEC });
const FINAL = process.env.MODE === "final"; const NOTES = []; let REAL = null;
if (FINAL) { REAL = pres; pres = mkPres(); pres.addSection({ title: SEC }); const _a = pres.addSlide.bind(pres); pres.addSlide = (o) => { const s = _a(o); s.addNotes = (t) => NOTES.push(t); return s; }; }

// ===== 1. Титул =====
{
  const s = pres.addSlide({ masterName: "Dark", sectionTitle: SEC }); s.dark = true;
  T(s, "Куда поставить\nтовар", { x: M, y: 1.35, w: 6.4, h: 2.0, fontSize: 50, bold: true, color: WHITE, valign: "bottom" });
  T(s, "Из отгрузок\nв план для каждого ТП", { x: M, y: 3.5, w: 6.2, h: 1.0, fontSize: 22, bold: true, color: WHITE });
  T(s, "Сколько продаст товар в новой точке, куда его поставить и куда не возить. Готовый список на месяц для каждого торгового представителя.", { x: M, y: 4.65, w: 5.9, h: 0.8, fontSize: 12.5, color: MUTED_D });
  [["ТП", 0.95], ["АНАЛИТИКУ", 1.6], ["РУКОВОДИТЕЛЮ", 1.95]].reduce((x, [t, w]) => { pill(s, x, 5.65, w, t, DK2, WHITE); return x + w + 0.15; }, M);
  s.addShape(pres.shapes.LINE, { x: M, y: 6.5, w: 5.9, h: 0, line: { color: LIME, width: 1.5 } });
  T(s, "КОМАНДА COMPASSION  ·  XCELERATE 2026  ·  КЕЙС METRIX", { x: M, y: 6.68, w: 7, h: 0.3, fontSize: 10.5, bold: true, color: MUTED_D, charSpacing: 1 });
  // макет списка ТП
  const x0 = 7.15, y0 = 1.2, cw = 5.6;
  card(s, x0, y0, cw, 4.95, "ghost");
  T(s, [{ text: "План на месяц", options: { bold: true, color: WHITE, breakLine: true } }, { text: "Айгерим, ТП R01  ·  15 постановок", options: { color: MUTED_D, fontSize: 10.5 } }], { x: x0 + 0.35, y: y0 + 0.3, w: 3.6, h: 0.65, fontSize: 15 });
  pill(s, x0 + cw - 1.75, y0 + 0.35, 1.4, "+3,2 млн ₸", LIME, DK);
  const rows = [["ПОСТАВИТЬ", "Корм для собак 1 кг", "Сеть O2947", "362 шт"], ["ПОСТАВИТЬ", "Корм для кошек премиум", "Сеть O2947", "789 шт"], ["ПОСТАВИТЬ", "Корм для собак 1 кг", "Сеть O2664", "190 шт"], ["НЕ ВОЗИТЬ", "Энергетик 0,25 л", "O0027 · 127 дней без заказа", ""]];
  rows.forEach(([tag, a, b, v], i) => {
    const y = y0 + 1.2 + i * 0.88, bad = tag === "НЕ ВОЗИТЬ";
    card(s, x0 + 0.3, y, cw - 0.6, 0.74, "light", DK);
    T(s, tag, { x: x0 + 0.5, y: y + 0.12, w: 1.5, h: 0.25, fontSize: 9, bold: true, color: bad ? CORAL : LIME, charSpacing: 1 });
    T(s, [{ text: a, options: { bold: true, color: WHITE, breakLine: true } }, { text: b, options: { color: MUTED_D, fontSize: 9.5 } }], { x: x0 + 0.5, y: y + 0.3, w: 3.4, h: 0.42, fontSize: 11.5 });
    if (v) T(s, v, { x: x0 + cw - 1.6, y, w: 1.1, h: 0.74, fontSize: 14, bold: true, color: WHITE, align: "right", valign: "middle" });
  });
  T(s, "ОТГРУЗКИ → ПРОГНОЗ → ПЛАН", { x: x0, y: 6.3, w: cw, h: 0.3, fontSize: 11, bold: true, color: LIME, align: "center", charSpacing: 1 });
  s.addNotes("Здравствуйте, мы команда compassion. Справа то, что получает торговый представитель: что поставить, сколько штук ждать и куда не возить. Дальше покажем, как мы к этому пришли. (~20 сек)");
}

// ===== 2. Для кого и что сдали =====
{
  const s = slide(false, "02", "Пользователь · результат", "Для кого работает решение");
  card(s, M, 1.9, 3.9, 4.45, "dark");
  T(s, "КТО ПОЛЬЗУЕТСЯ?", { x: M + 0.35, y: 2.2, w: 3.3, h: 0.3, fontSize: 10, bold: true, color: LIME, charSpacing: 1 });
  T(s, "Торговый представитель", { x: M + 0.35, y: 2.6, w: 3.3, h: 1.3, fontSize: 26, bold: true, color: WHITE });
  T(s, "Каждый месяц решает, какой товар предложить каждой точке, и не хочет возить то, что будет лежать.", { x: M + 0.35, y: 4.1, w: 3.2, h: 1.2, fontSize: 12, color: MUTED_D });
  // что нужно понять
  const x2 = 4.75;
  card(s, x2, 1.9, 3.9, 4.45);
  T(s, "ЧТО ЕМУ НУЖНО ПОНЯТЬ?", { x: x2 + 0.35, y: 2.2, w: 3.3, h: 0.3, fontSize: 10, bold: true, color: INK, charSpacing: 1 });
  [["ЧТО?", "какой товар поставить в точку", TEAL], ["СКОЛЬКО?", "сколько штук продаст в месяц", BLUE], ["КУДА НЕ НАДО?", "где товар уже лежит без движения", CORAL]].forEach(([h, t, c], i) => {
    const y = 2.75 + i * 1.12;
    T(s, h, { x: x2 + 0.35, y, w: 3.3, h: 0.35, fontSize: 17, bold: true, color: c });
    T(s, t, { x: x2 + 0.35, y: y + 0.38, w: 3.3, h: 0.5, fontSize: 12, color: MUTED });
  });
  // что сдаём
  const x3 = 8.9;
  card(s, x3, 1.9, 3.83, 4.45);
  T(s, "ЧТО МЫ СДАЁМ", { x: x3 + 0.35, y: 2.2, w: 3.2, h: 0.3, fontSize: 10, bold: true, color: INK, charSpacing: 1 });
  [["01", "forecast.csv", "прогноз для 4 000 пар", TEAL], ["02", "categories.csv", "6 групп точек + сети", BLUE], ["03", "plan.csv", "450 постановок и «не возить»", CORAL], ["04", "solve.py", "одна команда, 25 секунд", LIME_D]].forEach(([n, h, t, c], i) => {
    const y = 2.7 + i * 0.88;
    T(s, [{ text: n + "  ", options: { color: c } }, { text: h, options: { color: INK } }], { x: x3 + 0.35, y, w: 3.3, h: 0.32, fontSize: 14, bold: true });
    T(s, t, { x: x3 + 0.35, y: y + 0.34, w: 3.3, h: 0.3, fontSize: 11.5, color: MUTED });
  });
  note(s, "Ошибка 1,60:", "в среднем прогноз отличается от факта в 1,6 раза, у базового решения в 2,56. Идеал 1,0 недостижим.");
  s.addNotes("Наш пользователь: торговый представитель. Ему нужно три ответа: что поставить, сколько продаст и куда не возить. Мы сдаём прогноз, категории точек, план и код. Прогноз ошибается в среднем в 1,6 раза, базовое решение в 2,56. (~35 сек)");
}

// ===== 3. Ловушки =====
{
  const s = slide(false, "03", "Данные", "Сначала нашли ловушки в данных");
  card(s, M, 1.9, 3.75, 4.45, "dark");
  T(s, "578 239", { x: M + 0.35, y: 2.15, w: 3.2, h: 0.7, fontSize: 36, bold: true, color: WHITE });
  T(s, "строк отгрузок в исходном файле", { x: M + 0.35, y: 2.85, w: 3.1, h: 0.3, fontSize: 11.5, color: MUTED_D });
  T(s, "↓", { x: M + 0.35, y: 3.2, w: 1, h: 0.5, fontSize: 24, bold: true, color: CORAL });
  T(s, "575 385", { x: M + 0.35, y: 3.7, w: 3.2, h: 0.7, fontSize: 36, bold: true, color: LIME });
  T(s, "после удаления повторов, 5 694 строки исправлены", { x: M + 0.35, y: 4.4, w: 3.1, h: 0.55, fontSize: 11.5, color: MUTED_D });
  pill(s, M + 0.35, 5.55, 3.05, "Месячный файл не используем", CORAL, WHITE);
  const cols = [["ИСПРАВИЛИ", CORAL, [["Повторы", "2 854 строки записаны дважды, с тем же номером документа"], ["Неверные штуки", "5 694 строки не сходятся с суммой, пересчитали"], ["Месячный файл", "содержит те же ошибки, считаем по исходным отгрузкам"]]],
    ["УЧЛИ", BLUE, [["Возвраты", "2 224 строки с минусом, не считаем продажей"], ["Новые точки", "90 точек без даты открытия, возраст по первой отгрузке"], ["Тихие точки", "47 точек перестали заказывать, туда не ставим"]]]];
  cols.forEach(([h, c, rows], ci) => {
    const x = 4.6 + ci * 4.1;
    T(s, h, { x, y: 1.9, w: 3.9, h: 0.3, fontSize: 10.5, bold: true, color: c, charSpacing: 1 });
    rows.forEach(([a, t], ri) => {
      const y = 2.3 + ri * 1.37;
      card(s, x, y, 3.93, 1.22);
      s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.24, w: 0.16, h: 0.16, fill: { color: c }, line: { color: c } });
      T(s, a, { x: x + 0.6, y: y + 0.16, w: 3.1, h: 0.32, fontSize: 14, bold: true, color: INK });
      T(s, t, { x: x + 0.6, y: y + 0.5, w: 3.1, h: 0.62, fontSize: 11, color: MUTED });
    });
  });
  note(s, "Почему не месячный файл:", "в нём та же сумма штук (24 434 147), что в исходном файле вместе с повторами.");
  s.addNotes("Сначала разбирались с данными. Нашли повторы (одни и те же документы записаны дважды), строки, где штуки не сходятся с суммой, и возвраты. Месячный файл для быстрого старта уже содержит эти ошибки, поэтому считали всё по исходным отгрузкам. (~35 сек)");
}

// ===== 4. Перекос 2,2 =====
{
  const s = slide(true, "04", "Главная находка", "В новой точке товар продаётся хуже");
  T(s, "в 2,2 раза", { x: M, y: 1.95, w: 6, h: 1.2, fontSize: 64, bold: true, color: LIME });
  T(s, "меньше продаёт новая постановка, чем точки, где товар уже стоит", { x: M, y: 3.15, w: 5.6, h: 0.7, fontSize: 15, color: WHITE });
  [["Где товар уже стоит", 100, MUTED_D], ["Новая постановка", 45, LIME]].forEach(([t, v, c], i) => {
    const y = 4.2 + i * 0.95;
    T(s, t, { x: M, y, w: 4, h: 0.3, fontSize: 11.5, color: MUTED_D });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: y + 0.35, w: 5.0 * v / 100, h: 0.34, rectRadius: 0.17, fill: { color: c }, line: { color: c } });
    T(s, v + "%", { x: M + 5.0 * v / 100 + 0.15, y: y + 0.3, w: 1, h: 0.42, fontSize: 15, bold: true, color: WHITE, valign: "middle" });
  });
  const x = 7.1;
  [["ПОЧЕМУ", "ТП ставил товар туда, где ждал хороших продаж. Эти точки лучше средних. Если учиться на них, прогноз будет завышен.", CORAL],
    ["ЧТО МЫ СДЕЛАЛИ", "Учим модель на 2 000 реальных новых постановках. Базовое решение завышает продажи в 1,38 раза, а наше нет.", LIME]].forEach(([h, t, c], i) => {
    const y = 1.95 + i * 2.2;
    card(s, x, y, 5.63, 2.0, "ghost");
    T(s, h, { x: x + 0.35, y: y + 0.3, w: 5, h: 0.3, fontSize: 10.5, bold: true, color: c, charSpacing: 1 });
    T(s, t, { x: x + 0.35, y: y + 0.7, w: 4.95, h: 1.15, fontSize: 13.5, color: WHITE });
  });
  note(s, "Почему учим на новых постановках:", "только у этих 2 000 пар известно, сколько продаёт именно новая постановка.");
  s.addNotes("Главная находка. Где товар уже стоит, его берут в 2,2 раза больше, чем после новой постановки. ТП ставил товар туда, где ждал успеха. Поэтому модель учим на реальных новых постановках. Базовое решение этого не учитывает и завышает продажи. (~40 сек)");
}

// ===== 5. Как работает =====
{
  const s = slide(false, "05", "Как работает решение", "От отгрузок до плана", "Шесть шагов. Каждый можно проверить отдельно.");
  const st = [["01", "ДАННЫЕ", "отгрузки за 12+ месяцев, точки, товары, ТП"], ["02", "ЧИСТКА", "повторы, неверные штуки, возвраты"], ["03", "ЧТО ЗНАЕМ", "тип, площадь, район точки; берёт ли похожие товары"],
    ["04", "МОДЕЛЬ", "LightGBM: много простых правил «если… то…»"], ["05", "ПРОВЕРКА", "на точках, которых модель не видела"], ["06", "ПЛАН", "до 15 постановок на ТП и «не возить»"]];
  const cw = 1.9, gap = 0.135;
  st.forEach(([n, h, t], i) => {
    const x = M + i * (cw + gap), hi = i === 3;
    card(s, x, 2.3, cw, 2.45, hi ? "dark" : "light");
    T(s, n, { x: x + 0.25, y: 2.5, w: 1, h: 0.3, fontSize: 11, bold: true, color: hi ? LIME : LIME_D });
    T(s, h, { x: x + 0.25, y: 2.95, w: cw - 0.4, h: 0.35, fontSize: 13.5, bold: true, color: hi ? WHITE : INK });
    T(s, t, { x: x + 0.25, y: 3.4, w: cw - 0.45, h: 1.25, fontSize: 12, color: hi ? MUTED_D : MUTED });
    if (i < 5) T(s, "›", { x: x + cw - 0.03, y: 3.3, w: gap + 0.06, h: 0.4, fontSize: 16, bold: true, color: MUTED, align: "center" });
  });
  card(s, M, 5.0, W - 2 * M, 1.2);
  T(s, [{ text: "ЧЕСТНАЯ ПРОВЕРКА  ", options: { bold: true, color: LIME_D } }, { text: "2 000 пар с известным ответом делим на 5 частей по точкам. Учим на четырёх, проверяем на пятой. Сети считаем отдельно: примеров мало, модель их занижала.", options: { color: INK } }],
    { x: M + 0.35, y: 5.0, w: W - 2 * M - 0.7, h: 1.2, fontSize: 13.5, valign: "middle" });
  note(s, "Почему LightGBM:", "хорошо работает с таблицами и даёт одинаковый результат. CatBoost и другие варианты точнее не стали.");
  s.addNotes("Решение состоит из шести шагов: данные, чистка, что мы знаем о паре, модель, проверка и план. Модель LightGBM состоит из множества простых правил «если… то…». Проверяли честно: на точках, которых модель не видела. (~35 сек)");
}

// ===== 6. Результат =====
{
  const s = slide(true, "06", "Точность прогноза", "Ошибка 1,60 против 2,56 у базового решения");
  card(s, M, 1.95, 4.1, 4.4, "ghost");
  T(s, "ВСЕ 2 000 ПАР", { x: M + 0.35, y: 2.2, w: 3.4, h: 0.3, fontSize: 10, bold: true, color: MUTED_D, charSpacing: 1 });
  T(s, "1,60", { x: M + 0.35, y: 2.55, w: 3.4, h: 1.25, fontSize: 80, bold: true, color: LIME });
  T(s, [{ text: "у базового решения  ", options: { color: MUTED_D } }, { text: "2,56", options: { color: CORAL, bold: true, strike: "sngStrike" } }], { x: M + 0.35, y: 3.98, w: 3.4, h: 0.35, fontSize: 13 });
  [["1,66", "новые точки, мало истории"], ["1,88", "простое правило без модели"]].forEach(([n, t], i) => {
    const y = 4.45 + i * 0.85;
    T(s, n, { x: M + 0.35, y, w: 1.2, h: 0.6, fontSize: 22, bold: true, color: WHITE, valign: "middle" });
    T(s, t, { x: M + 1.55, y, w: 2.3, h: 0.6, fontSize: 11.5, color: MUTED_D, valign: "middle" });
  });
  const x0 = 5.0;
  card(s, x0, 1.95, 7.73, 4.4, "ghost");
  T(s, [{ text: "● ", options: { color: LIME } }, { text: "наша модель    ", options: { color: WHITE } }, { text: "● ", options: { color: CORAL } }, { text: "базовое решение    ", options: { color: WHITE } }, { text: "чем короче полоска, тем точнее", options: { color: MUTED_D } }], { x: x0 + 0.35, y: 2.15, w: 7, h: 0.3, fontSize: 11 });
  const G = [["Импульс", 1.45, 2.19], ["Корма", 1.88, 3.86], ["Напитки", 1.54, 2.52], ["Снеки", 1.52, 2.36], ["Шоколад", 1.61, 2.19]];
  G.forEach(([n, a, b], i) => {
    const y = 2.65 + i * 0.7, bx = x0 + 1.7, sc = 4.6 / 4;
    T(s, n, { x: x0 + 0.35, y, w: 1.3, h: 0.56, fontSize: 12.5, bold: true, color: WHITE, valign: "middle" });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: bx, y: y + 0.04, w: a * sc, h: 0.2, rectRadius: 0.1, fill: { color: LIME }, line: { color: LIME } });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: bx, y: y + 0.32, w: b * sc, h: 0.2, rectRadius: 0.1, fill: { color: CORAL }, line: { color: CORAL } });
    T(s, ru(a.toFixed(2)), { x: bx + a * sc + 0.1, y: y - 0.02, w: 0.7, h: 0.3, fontSize: 10.5, bold: true, color: LIME });
    T(s, ru(b.toFixed(2)), { x: bx + b * sc + 0.1, y: y + 0.26, w: 0.7, h: 0.3, fontSize: 10.5, bold: true, color: CORAL });
  });
  note(s, "Без модели:", "обычные продажи товара в точках этого типа, умножить на силу точки, разделить на 2,2. Это даёт 1,88, модель точнее.");
  s.addNotes("В среднем ошибаемся в 1,6 раза, базовое решение в 2,56. Лучше во всех пяти группах, хуже всего с кормами. Для новых точек 1,66. Даже простое правило без модели даёт 1,88. (~40 сек)");
}

// ===== 7. Похожие точки =====
{
  const s = slide(false, "07", "Проверка идеи кейса", "Похожие товары помогают, а магазины нет");
  [["✕", "ПОХОЖИЕ МАГАЗИНЫ", "помогли только для 4 товаров из 40, для 19 стало хуже", CORAL, "dark"], ["✓", "ПОХОЖИЕ ТОВАРЫ", "точка, которая берёт один энергетик, возьмёт и второй. Ошибка 1,65\u00a0→\u00a01,60", TEAL, "light"]].forEach(([ic, h, t, c, k], i) => {
    const x = M + i * 6.12;
    card(s, x, 1.9, 6.0, 1.25, k);
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: 2.27, w: 0.5, h: 0.5, fill: { color: c }, line: { color: c } });
    s.addImage({ data: IC[ic === "✕" ? "FaXmark" : "FaCheck"], x: x + 0.42, y: 2.39, w: 0.26, h: 0.26 });
    T(s, h, { x: x + 1.0, y: 2.1, w: 4.8, h: 0.3, fontSize: 10.5, bold: true, color: c, charSpacing: 1 });
    T(s, t, { x: x + 1.0, y: 2.42, w: 4.8, h: 0.6, fontSize: 12.5, color: k === "dark" ? WHITE : INK });
  });
  const tc = { "АЗС": ORANGE, "Супермаркет": TEAL, "У дома": BLUE };
  [["Энергетик 0,45 л", [["АЗС", 136], ["Супермаркет", 22], ["У дома", 10]]], ["Кола 1,5 л", [["Супермаркет", 90], ["У дома", 12], ["АЗС", 2]]]].forEach(([t, R], i) => {
    const x = M + i * 6.12, max = R[0][1];
    card(s, x, 3.35, 6.0, 3.05);
    T(s, [{ text: t, options: { bold: true, color: INK } }, { text: "   штук в месяц", options: { color: MUTED, fontSize: 10.5 } }], { x: x + 0.35, y: 3.55, w: 5.3, h: 0.35, fontSize: 14 });
    R.forEach(([n, v], j) => {
      const y = 4.15 + j * 0.7;
      T(s, n, { x: x + 0.35, y, w: 1.6, h: 0.45, fontSize: 12, color: INK, valign: "middle" });
      hbar(s, x + 2.0, y + 0.1, 3.0 * v / max, 0.26, tc[n]);
      T(s, String(v), { x: x + 2.0 + Math.max(3.0 * v / max, 0.26) + 0.12, y, w: 0.7, h: 0.45, fontSize: 14, bold: true, color: INK, valign: "middle" });
    });
  });
  note(s, "Вывод:", "важна не площадь, а кто ходит в магазин. В файле similarity_by_sku.csv это показано по каждому из 40 товаров.");
  s.addNotes("Кейс просит проверить идею «похожие точки продают похожее». Похожие магазины помогли только для 4 товаров из 40. Работают похожие товары в одной точке. И у каждого товара своё место: энергетик на заправке, большая кола в супермаркете. (~40 сек)");
}

// ===== 8. Категории =====
{
  const s = slide(true, "08", "Категории точек", "6 групп по каждому товару плюс сети");
  card(s, M, 1.9, 6.6, 4.45, "ghost");
  T(s, [{ text: "Энергетик 0,45 л", options: { bold: true, color: WHITE } }, { text: "   прогноз, шт/мес", options: { color: MUTED_D, fontSize: 10.5 } }], { x: M + 0.35, y: 2.1, w: 6, h: 0.35, fontSize: 14 });
  const V = [["A", 58], ["B", 27], ["C", 17], ["D", 12], ["E", 8], ["F", 5], ["Сети", 178]];
  const base = 5.8, top = 2.75, bw = 0.62;
  V.forEach(([k, v], i) => {
    const x = M + 0.45 + i * 0.86, h = (base - top) * v / 178, c = k === "Сети" ? ORANGE : LIME;
    s.addShape(pres.shapes.RECTANGLE, { x, y: base - h, w: bw, h, fill: { color: c, transparency: k === "Сети" ? 0 : i * 11 }, line: { type: "none" } });
    T(s, String(v), { x: x - 0.2, y: base - h - 0.32, w: bw + 0.4, h: 0.28, fontSize: 11.5, bold: true, color: WHITE, align: "center" });
    T(s, k, { x: x - 0.2, y: base + 0.08, w: bw + 0.4, h: 0.28, fontSize: 11, color: MUTED_D, align: "center" });
  });
  const x2 = 7.4;
  card(s, x2, 1.9, 5.33, 2.15, "ghost");
  T(s, "ЧЕМ БОЛЬШЕ ГРУПП, ТЕМ ТОЧНЕЕ", { x: x2 + 0.35, y: 2.1, w: 4.6, h: 0.3, fontSize: 10, bold: true, color: MUTED_D, charSpacing: 1 });
  [["1", "1,92"], ["3", "1,64"], ["4", "1,60"], ["6", "1,55"]].forEach(([k, v], i) => {
    const x = x2 + 0.35 + i * 1.2;
    T(s, v, { x, y: 2.55, w: 1.15, h: 0.6, fontSize: 24, bold: true, color: i === 3 ? LIME : WHITE });
    T(s, k + (k === "1" ? " группа" : k === "6" ? " групп" : " группы"), { x, y: 3.2, w: 1.15, h: 0.3, fontSize: 10.5, color: MUTED_D });
  });
  card(s, x2, 4.2, 5.33, 2.15, "ghost");
  [["A", "самые сильные точки, часто АЗС", LIME, DK], ["F", "самые слабые, часто магазины у дома", DKL, WHITE], ["Сети", "отдельная группа, берут больше всех", ORANGE, DK]].forEach(([k, t, c, tcol], i) => {
    const y = 4.42 + i * 0.6;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x2 + 0.35, y, w: 0.85, h: 0.42, rectRadius: 0.1, fill: { color: c }, line: { color: c } });
    T(s, k, { x: x2 + 0.35, y, w: 0.85, h: 0.42, fontSize: 12, bold: true, color: tcol, align: "center", valign: "middle" });
    T(s, t, { x: x2 + 1.4, y, w: 3.8, h: 0.42, fontSize: 12, color: WHITE, valign: "middle" });
  });
  note(s, "Список test_pairs не используем:", "группы посчитаны по прогнозу для всех 120 000 пар, не больше 7 значений на товар.");
  s.addNotes("Группы строим отдельно для каждого товара: одна точка может быть A по энергетику и F по шоколаду. Чем больше групп, тем точнее: с шестью ошибка 1,55. Сети считаем отдельной группой. (~30 сек)");
}

// ===== 9. Сети =====
{
  const s = slide(false, "09", "Сети", "5% точек дают больше половины денег");
  card(s, M, 1.9, 3.91, 4.45, "dark");
  T(s, "56%", { x: M + 0.35, y: 2.1, w: 3.4, h: 1.3, fontSize: 80, bold: true, color: LIME });
  T(s, "оборота дают сети, это всего 5% точек", { x: M + 0.35, y: 3.45, w: 3.3, h: 0.6, fontSize: 14, bold: true, color: WHITE });
  T(s, "Оборот всех точек: 1,05 млрд ₸ в месяц", { x: M + 0.35, y: 4.3, w: 3.3, h: 0.6, fontSize: 12, color: MUTED_D });
  pill(s, M + 0.35, 5.6, 2.5, "283 из 450 постановок", LIME, DK);
  const x2 = M + 4.11;
  card(s, x2, 1.9, 3.91, 4.45);
  T(s, "ДОЛЯ ОБОРОТА", { x: x2 + 0.35, y: 2.1, w: 3.3, h: 0.3, fontSize: 10, bold: true, color: INK, charSpacing: 1 });
  [["Сети", 56, ORANGE], ["Магазины у дома", 15, CORAL], ["Продуктовые", 12, TEAL], ["Супермаркеты", 7, BLUE], ["АЗС", 6, LIME_D], ["Киоски и кафе", 3, MUTED]].forEach(([n, p, c], i) => {
    const y = 2.55 + i * 0.6;
    T(s, n, { x: x2 + 0.35, y, w: 2.3, h: 0.28, fontSize: 11.5, color: INK });
    T(s, p + "%", { x: x2 + 2.55, y, w: 1.0, h: 0.28, fontSize: 11.5, bold: true, color: c, align: "right" });
    hbar(s, x2 + 0.35, y + 0.32, 3.2 * p / 56, 0.12, c, 3.2);
  });
  const x3 = M + 8.22;
  card(s, x3, 1.9, 3.91, 4.45);
  T(s, "СЧИТАЕМ ОТДЕЛЬНО", { x: x3 + 0.35, y: 2.1, w: 3.1, h: 0.3, fontSize: 10, bold: true, color: INK, charSpacing: 1 });
  T(s, [{ text: "2,29", options: { color: CORAL, strike: "sngStrike" } }, { text: "  →  ", options: { color: MUTED } }, { text: "1,52", options: { color: TEAL } }], { x: x3 + 0.35, y: 2.4, w: 3.2, h: 0.6, fontSize: 26, bold: true });
  T(s, "Модель занижала сети, поэтому для них свой простой расчёт.", { x: x3 + 0.35, y: 3.05, w: 3.2, h: 0.5, fontSize: 11, color: MUTED });
  T(s, "ГЛАВНЫЙ РИСК", { x: x3 + 0.35, y: 3.75, w: 3.2, h: 0.3, fontSize: 10, bold: true, color: CORAL, charSpacing: 1 });
  T(s, "Расчёт проверен всего на 18 парах из 12 сетей. На такой малой выборке 1,52 могло получиться случайно. А на сети приходится 283 из 450 постановок и 49 из 59 млн ₸ ожидаемой выручки. Если расчёт ошибается, план по сетям завышен.", { x: x3 + 0.35, y: 4.08, w: 3.2, h: 2.1, fontSize: 11, color: INK });
  note(s, "Как снижаем риск:", "сетям сначала даём пробную партию и через месяц сверяем факт с прогнозом.");
  s.addNotes("Больше половины денег дают сети, это всего 5% точек. Модель их занижала, поэтому для сетей отдельный простой расчёт: ошибка 1,52 вместо 2,29. Главный риск: это проверено всего на 18 парах, а на сети приходится 49 из 59 млн ₸ плана. Поэтому сетям сначала даём пробную партию. (~35 сек)");
}

// ===== 10. План =====
{
  const s = slide(true, "10", "План для ТП", "Что поставить и куда не возить");
  [["450", "постановок, до 15 на ТП", "ghost", WHITE], ["+59 млн ₸", "в месяц по оценке модели", "lime", DK], ["81%", "от лучшего возможного плана", "ghost", WHITE]].forEach(([n, t, k, c], i) => {
    const w = 3.91, x = M + i * (w + 0.2);
    card(s, x, 1.9, w, 1.2, k === "lime" ? "light" : "ghost", k === "lime" ? LIME : undefined);
    T(s, n, { x: x + 0.3, y: 1.98, w: w - 0.5, h: 0.62, fontSize: 30, bold: true, color: c, valign: "middle" });
    T(s, t, { x: x + 0.3, y: 2.62, w: w - 0.5, h: 0.32, fontSize: 11.5, color: k === "lime" ? DK : MUTED_D });
  });
  T(s, [{ text: "ПРИМЕР:  ", options: { color: MUTED_D } }, { text: "Айгерим, ТП R01", options: { color: WHITE } }], { x: M, y: 3.25, w: 6, h: 0.3, fontSize: 11, bold: true, charSpacing: 1 });
  const col = (x, head, c, rows) => {
    T(s, head, { x, y: 3.65, w: 5.9, h: 0.3, fontSize: 11, bold: true, color: c, charSpacing: 1 });
    rows.forEach(([a, b, v], i) => {
      const y = 4.05 + i * 0.82;
      card(s, x, y, 5.97, 0.7, "ghost");
      T(s, [{ text: a, options: { bold: true, color: WHITE, breakLine: true } }, { text: b, options: { color: MUTED_D, fontSize: 9.5 } }], { x: x + 0.3, y, w: 3.4, h: 0.7, fontSize: 12, valign: "middle" });
      T(s, v, { x: x + 3.6, y, w: 2.15, h: 0.7, fontSize: 12, bold: true, color: c, align: "right", valign: "middle" });
    });
  };
  col(M, "ПОСТАВИТЬ", LIME, [["Корм для собак 1 кг", "Сеть O2947", "362 шт · 684 тыс ₸"], ["Корм для кошек премиум", "Сеть O2947", "789 шт · 466 тыс ₸"], ["Корм для собак 1 кг", "Сеть O2664", "190 шт · 359 тыс ₸"]]);
  col(6.76, "НЕ ВОЗИТЬ", CORAL, [["Энергетик 0,25 л", "O0027 · обычно раз в 42 дня", "127 дн. без заказа"], ["Тёмный шоколад", "O0087 · был один завоз", "327 дн. без заказа"]]);
  note(s, "Как проверили «не возить»:", "из отмеченных нами пар потом снова заказали 16%, у правила «10 недель без заказа»: 26%.");
  s.addNotes("Вот что видит ТП: что поставить, сколько штук и тенге ждать, и куда не возить, с причиной. Ставим, только если партия уйдёт за 2 месяца с вероятностью от 70%. На известных ответах наш выбор берёт 81% от лучшего возможного. (~45 сек)");
}

// ===== 11. Ограничения =====
{
  const s = slide(false, "11", "Честно о слабых местах", "Одна цифра и её неопределённость", "Показываем, где решению можно доверять, а где нужна осторожность.");
  [["1,88", "Корма для животных", "Самая неточная группа. Корм берут там, где живут хозяева питомцев, а этих данных нет.", CORAL, "dark"],
    ["18", "пар для проверки сетей", "Правило для сетей проверено на малой выборке, а в плане сетей много.", ORANGE, "light"],
    ["≈ 20", "проверок идей", "Идеи выбирали на тех же 2 000 парах, поэтому на новых данных ошибка может быть чуть выше 1,60.", BLUE, "light"]].forEach(([n, h, t, c, k], i) => {
    const x = M + i * 4.1, dk = k === "dark";
    card(s, x, 2.3, 3.93, 4.0, k);
    T(s, n.replace("≈ ", "≈"), { x: x + 0.35, y: 2.6, w: 3.2, h: 1.1, fontSize: 54, bold: true, color: dk ? LIME : c });
    T(s, h, { x: x + 0.35, y: 3.85, w: 3.3, h: 0.4, fontSize: 16, bold: true, color: dk ? WHITE : INK });
    T(s, t, { x: x + 0.35, y: 4.4, w: 3.25, h: 1.7, fontSize: 13, color: dk ? MUTED_D : MUTED });
  });
  note(s, "Остальная ошибка:", "во многом случайна: точки заказывают партиями раз в 1-3 недели. Из 14 идей заметно помогли две.");
  s.addNotes("Слабые места называем сами: корма, сети на малой выборке и то, что идеи выбирали на тех же данных. С адресами точек и данными о районе улучшили бы корма. (~35 сек)");
}

// ===== 12. Как пользоваться =====
{
  const s = slide(true, "12", "Внедрение", "Как пользоваться каждый месяц");
  [["01", "Делить точки", "6 групп по каждому товару, сети отдельно. Пересчитывать раз в месяц."], ["02", "Поправка", "Продажи там, где товар уже стоит, делить на 2,2."],
    ["03", "Новые точки", "Опираться на тип, площадь и район, пока нет 3 месяцев истории."], ["04", "Не возить", "Нет заказа дольше трёх обычных интервалов, минимум 6 недель."]].forEach(([n, h, t], i) => {
    const x = M + i * 3.07;
    card(s, x, 2.0, 2.9, 3.35, "ghost");
    T(s, n, { x: x + 0.3, y: 2.3, w: 1.5, h: 0.6, fontSize: 32, bold: true, color: LIME });
    T(s, h, { x: x + 0.3, y: 3.15, w: 2.4, h: 0.4, fontSize: 17, bold: true, color: WHITE });
    T(s, t, { x: x + 0.3, y: 3.7, w: 2.35, h: 1.5, fontSize: 13, color: MUTED_D });
  });
  card(s, M, 5.65, W - 2 * M, 1.2, "light", LIME);
  T(s, [{ text: "Спасибо!  ", options: { bold: true, color: DK, fontSize: 22 } }, { text: "Запуск: python solve.py, около 25 секунд, одинаковый результат. Код и все файлы в приложении.", options: { color: DK, fontSize: 13 } }],
    { x: M + 0.4, y: 5.65, w: W - 2 * M - 0.8, h: 1.2, valign: "middle" });
  s.addNotes("Четыре правила, которыми аналитик может пользоваться даже без модели. Код запускается одной командой. Спасибо, готовы ответить на вопросы. (~35 сек)");
}

if (FINAL) {
  const SPEECH = fs.existsSync(__dirname + "/notes_speech.json") ? JSON.parse(fs.readFileSync(__dirname + "/notes_speech.json", "utf8")) : [];
  pres = REAL;
  NOTES.forEach((n, i) => {
    const s = pres.addSlide({ masterName: "Plain", sectionTitle: SEC });
    s.addImage({ path: `${__dirname}/img/s${String(i + 1).padStart(2, "0")}.png`, x: 0, y: 0, w: W, h: 7.5, altText: TITLES[i] });
    s.addNotes(SPEECH[i] || n);
  });
} else {
  await pres.writeFile({ fileName: __dirname + "/metrix_main.pptx" }); console.log("main ok"); return;
}
F = "Arial";
// ===== Приложение =====
SEC = "Приложение";
pres.addSection({ title: SEC });
let AN = 0;
const app = (title) => { const s = slide(false, "П" + ++AN, "Приложение", title); return s; };
{
  const s = pres.addSlide({ masterName: "Dark", sectionTitle: SEC }); s.dark = true;
  T(s, "ПРИЛОЖЕНИЕ", { x: M, y: 2.3, w: 6, h: 0.35, fontSize: 12, bold: true, color: LIME, charSpacing: 2 });
  T(s, "Код и файлы решения", { x: M, y: 2.75, w: 12, h: 1.0, fontSize: 40, bold: true, color: WHITE });
  T(s, "Как запустить · полные файлы на Google Drive · method.md · образцы categories.csv, forecast.csv, plan.csv · similarity_by_sku.csv · report.md · README · requirements.txt · features.py · solve.py", { x: M, y: 3.95, w: 11.6, h: 0.9, fontSize: 14, color: MUTED_D });
}
{
  const s = app("Как запустить и где полные файлы");
  T(s, [{ text: "ЗАПУСК, ОКОЛО 25 СЕКУНД", options: { bold: true, color: LIME_D, fontSize: 11, breakLine: true } },
    { text: "1. Python 3.13\n2. pip install -r requirements.txt\n3. python solve.py\nПапка data лежит рядом с solve.py. LightGBM: seed фиксирован, deterministic=True, num_threads=2, два запуска дают одинаковые файлы.", options: { fontSize: 13, color: INK } }],
    { x: M, y: 1.95, w: 5.8, h: 2.6 });
  T(s, [{ text: "РЕЗУЛЬТАТ: ПАПКА SUBMISSION/", options: { bold: true, color: LIME_D, fontSize: 11, breakLine: true } },
    { text: "categories.csv: 120 000 строк, группы A-F и KA\nforecast.csv: 4 000 пар из test_pairs\nplan.csv: 47 050 строк: current, new (до 15 на ТП), do_not_sell, причина\nmethod.md: описание метода\nreport.md: все цифры для защиты\nsimilarity_by_sku.csv: где «похожие точки» работают", options: { fontSize: 13, color: INK } }],
    { x: 6.78, y: 1.95, w: 5.95, h: 2.6 });
  T(s, [{ text: "ПОЛНЫЕ ФАЙЛЫ: GOOGLE DRIVE", options: { bold: true, color: LIME_D, fontSize: 11, breakLine: true } }, { text: LINK, options: { bold: true, color: INK, fontSize: 15, hyperlink: { url: LINK } } }], { x: M, y: 4.85, w: 12.1, h: 0.75 });
}
D.method.forEach((paras, i) => {
  const s = app(`method.md (${i + 1}/${D.method.length})`);
  T(s, paras.map((p, j) => ({ text: p, options: { breakLine: j < paras.length - 1, paraSpaceAfter: 8 } })), { x: M, y: 1.9, w: W - 2 * M, h: 5.2, fontSize: 11.5, color: INK });
});
const tbl = (s, head, rows, colW, y = 1.9, rowH = 0.3, fs = 10) => s.addTable(
  [head.map((c) => ({ text: c, options: { bold: true, color: WHITE, fill: { color: DK } } })), ...rows.map((r) => r.map((c) => ({ text: String(c), options: { color: INK, fill: { color: WHITE } } })))],
  { x: M, y, w: W - 2 * M, colW, fontSize: fs, fontFace: "Courier New", border: { type: "solid", pt: 0.5, color: LINE }, rowH });
const csvName = { categories: "categories.csv", forecast: "forecast.csv", plan: "plan.csv" };
Object.entries(D.csv).forEach(([k, v]) => {
  const s = app(`${csvName[k]}: ${v.rows.toLocaleString("ru-RU")} строк (образец)`);
  tbl(s, v.cols, v.sample, k === "plan" ? [0.7, 0.9, 0.7, 1.25, 0.9, 1.2, 1.0, 5.48] : v.cols.map(() => (W - 2 * M) / v.cols.length));
  let st = "";
  if (k === "categories") st = "Распределение: " + Object.entries(v.stats).map(([a, b]) => `${a}: ${b.toLocaleString("ru-RU")}`).join(", ");
  if (k === "forecast") st = `Прогноз, шт/мес: медиана ${v.stats["50%"]}, среднее ${v.stats.mean}, минимум ${v.stats.min}, максимум ${v.stats.max}`;
  if (k === "plan") st = "Итого: " + v.stats.map((r) => `${r[0]}: ${r[1].toLocaleString("ru-RU")} строк, ${Math.round(r[2] / 1e6)} млн ₸`).join("; ");
  T(s, st + ". Полный файл по ссылке на Google Drive.", { x: M, y: 6.6, w: W - 2 * M, h: 0.45, fontSize: 10.5, color: MUTED });
});
{
  const sim = fs.readFileSync(SUB + "similarity_by_sku.csv", "utf8").trim().split("\n").map((l) => { const r = []; let q = false, c = ""; for (const ch of l) { if (ch === '"') q = !q; else if (ch === "," && !q) { r.push(c); c = ""; } else c += ch; } r.push(c); return r; });
  const [hd, ...rows] = sim;
  [rows.slice(0, 20), rows.slice(20)].forEach((part, i) => {
    const s = app(`similarity_by_sku.csv (${i + 1}/2)`);
    tbl(s, hd, part, [0.8, 3.9, 2.2, 1.4, 1.4, 1.4, 1.033], 1.75, 0.235, 9);
  });
}
const codeSlide = (title, lines) => {
  const s = app(title);
  T(s, lines.join("\n") || " ", { x: M + 0.1, y: 1.9, w: W - 2 * M - 0.2, h: 5.2, fontSize: 8.5, fontFace: "Courier New", color: INK });
};
{
  const rep = fs.readFileSync(SUB + "report.md", "utf8").replace(/\n+$/, "").split("\n");
  const n = Math.ceil(rep.length / 34);
  for (let i = 0; i < n; i++) codeSlide(`report.md (${i + 1}/${n})`, rep.slice(i * 34, i * 34 + 34));
}
Object.entries(D.code).forEach(([f, parts]) => parts.forEach((lines, i) => codeSlide(parts.length > 1 ? `${f} (${i + 1}/${parts.length})` : f, lines)));

await pres.writeFile({ fileName: __dirname + "/metrix_v7.pptx" }); console.log("ok");
})();
