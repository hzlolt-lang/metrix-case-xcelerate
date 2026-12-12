// Новые версии слайдов 1–3 и 5–12 (слайд 4 остаётся прежним)
module.exports = function (ctx) {
  const { pres, C, X, NAVY, PALE, MUTED, W, M, grp, nm, sh, T, box, icon, source, chartBase, v3d, content, SEC, IC, A, setG } = ctx;
  const TEAL = "14B8A6", AMBER = "F59E0B", CORAL = "F97366", VIOLET = "8B5CF6", GREY = "94A3B8", TEAL_D = "0F766E";
  const S = {};

  // ---------- 1 ----------
  S[1] = () => {
    setG(0); const s = pres.addSlide({ masterName: "Dark", sectionTitle: SEC });
    let g = grp();
    T(s, "XCELERATE 2026  ·  кейс metrix", { x: M, y: 1.55, w: 6, h: 0.35, fontSize: 12, color: "93C5FD", bold: true, charSpacing: 1, objectName: nm(g) });
    T(s, "Куда поставить\nтовар и сколько\nон продаст", { x: M, y: 2.0, w: 6.75, h: 2.6, fontSize: 46, bold: true, color: C.background1, valign: "top", lineSpacingMultiple: 1.05, objectName: nm(g) });
    g = grp();
    s.addShape(pres.shapes.LINE, { x: M, y: 4.85, w: 0.6, h: 0, line: { color: AMBER, width: 2.5 }, objectName: nm(g) });
    T(s, "Прогноз продаж для новых постановок, категории точек и план на месяц для каждого торгового представителя", { x: M, y: 5.0, w: 5.8, h: 0.8, fontSize: 12, color: "9FB4DE", valign: "top", objectName: nm(g) });
    T(s, "Команда compassion  ·  12–13 декабря 2026", { x: M, y: 6.6, w: 7, h: 0.35, fontSize: 11, color: "8FA8D8" });
    g = grp();
    box(s, 7.35, 1.2, 5.4, 2.95, { fill: "FFFFFF", tr: 90, line: "4C7BE0", r: 0.18, so: 0.25, name: nm(g) });
    T(s, "Ошибка прогноза", { x: 7.7, y: 1.45, w: 3, h: 0.35, fontSize: 13, color: "C7D7F5", objectName: nm(g) });
    T(s, "1,60", { x: 7.65, y: 1.8, w: 2.8, h: 1.3, fontSize: 72, bold: true, color: C.background1, objectName: nm(g) });
    T(s, "в среднем прогноз отличается от факта в 1,6 раза", { x: 7.7, y: 3.15, w: 2.9, h: 0.7, fontSize: 11, color: "C7D7F5", valign: "top", objectName: nm(g) });
    // столбики из шариков: шарики падают и набирают высоту
    [["Мы", 5, TEAL, "1,60"], ["База", 8, CORAL, "2,56"]].forEach(([l, rows, c, lab], i) => {
      const g2 = grp(), x0 = 10.85 + i * 0.95, colW = 0.5, base = 3.6, top = base - rows * 0.215;
      // шарики разного размера, плотно набитые в столбик
      let seed = 7 + i * 13; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
      let y = base, x = x0, rowH = 0;
      while (true) {
        const d = 0.07 + rnd() * 0.13;
        if (x + d > x0 + colW + 0.01) { x = x0 + rnd() * 0.03; y -= rowH * 0.82; rowH = 0; }
        if (y - d < top) break;
        const tone = rnd() < 0.35 ? (i ? "FDA4AF" : "5EEAD4") : (rnd() < 0.5 ? c : (i ? "E85D4A" : "0D9488"));
        s.addShape(pres.shapes.OVAL, { x, y: y - d - rnd() * 0.02, w: d, h: d, fill: { color: tone }, line: { type: "none" }, objectName: nm(g2, "drop") });
        x += d * 0.92; rowH = Math.max(rowH, d);
      }
      T(s, lab, { x: x0 - 0.25, y: top - 0.33, w: 0.93, h: 0.3, fontSize: 11, bold: true, color: C.background1, align: "center", objectName: nm(g2) });
      T(s, l, { x: x0 - 0.25, y: base + 0.03, w: 0.93, h: 0.28, fontSize: 10, color: "C7D7F5", align: "center", objectName: nm(g2) });
    });
    g = grp();
    box(s, 7.35, 4.35, 3.45, 2.2, { fill: "FFFFFF", tr: 90, line: "4C7BE0", r: 0.18, so: 0.25, name: nm(g) });
    s.addChart(pres.charts.DOUGHNUT, [{ name: "x", labels: ["a", "b"], values: [81, 19] }], { x: 7.5, y: 4.5, w: 1.9, h: 1.9, holeSize: 70, chartColors: [AMBER, "24407F"], showValue: false, showPercent: false, showLegend: false, showTitle: false, dataBorder: { pt: 0, color: "24407F" }, objectName: nm(g, "wheel") });
    T(s, "81%", { x: 7.5, y: 5.2, w: 1.9, h: 0.5, fontSize: 20, bold: true, color: AMBER, align: "center", objectName: nm(g) });
    T(s, "от максимально возможной выручки плана", { x: 9.45, y: 4.6, w: 1.25, h: 1.7, fontSize: 10, color: "C7D7F5", valign: "middle", objectName: nm(g) });
    g = grp();
    box(s, 11.0, 4.35, 1.75, 1.3, { fill: "FFFFFF", tr: 90, line: "4C7BE0", r: 0.16, so: 0.2, name: nm(g) });
    T(s, "450", { x: 11.0, y: 4.45, w: 1.75, h: 0.5, fontSize: 20, bold: true, color: C.background1, align: "center", objectName: nm(g) });
    T(s, "постановок", { x: 11.0, y: 4.95, w: 1.75, h: 0.35, fontSize: 9.5, color: "C7D7F5", align: "center", objectName: nm(g) });
    s.addNotes("Здравствуйте, мы команда compassion. Наш кейс от metrix: какой товар в какую точку везти, сколько он там продаст и куда возить не стоит. Справа главные цифры, к ним вернёмся в конце. (~30 сек)");
  };

  // ---------- 2 ----------
  S[2] = () => {
    const s = content("Каждая ошибка стоит денег. Как мы решаем задачу", "Steps");
    [["FaStoreSlash", "Не привезли", " товар туда, где его бы купили. Дистрибьютор теряет продажи."],
      ["FaBoxOpen", "Привезли", " товар туда, где его не берут. Партия лежит, деньги магазина заморожены."]].forEach(([ic, lead, rest], i) => {
      const x = M + 0.1 + i * 6.05, g = grp();
      box(s, x, 1.35, 5.85, 1.25, { r: 0.18, so: 0.18, name: nm(g) });
      s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: 1.6, w: 0.75, h: 0.75, fill: { color: "FDECEC" }, line: { type: "none" }, objectName: nm(g) });
      icon(s, ic + "_r", x + 0.44, 1.79, 0.37, nm(g));
      T(s, [{ text: lead, options: { bold: true, color: "D9363E" } }, { text: rest, options: { color: C.text1 } }], { x: x + 1.2, y: 1.35, w: 4.5, h: 1.25, fontSize: 14, valign: "middle", objectName: nm(g) });
    });
    const cols = [C.accent1, TEAL, AMBER, VIOLET];
    const st = [["FaBroom", "Чистим данные", "Убираем повторы и чиним неверные количества"], ["FaChartLine", "Прогноз", "Сколько штук в месяц продаст товар в новой точке"],
      ["FaLayerGroup", "Делим точки", "6 категорий по каждому товару и отдельно сети"], ["FaListCheck", "Даём план", "До 15 постановок на ТП и список «не возить»"]];
    st.forEach(([ic, h, t], i) => {
      const x = M + 0.1 + i * 3.05, y = i % 2 ? 3.3 : 2.85, g = grp();
      box(s, x, y, 2.75, 2.45, { r: 0.2, so: 0.28, name: nm(g, "pop") });
      s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: y + 0.25, w: 0.7, h: 0.7, fill: { color: cols[i] }, line: { type: "none" }, shadow: sh(0.25, 10, 4), objectName: nm(g, "pop") });
      icon(s, ic, x + 0.43, y + 0.43, 0.34, nm(g, "pop"));
      T(s, "Шаг " + (i + 1), { x: x + 1.4, y: y + 0.35, w: 1.15, h: 0.45, fontSize: 12, bold: true, color: cols[i], align: "right", objectName: nm(g, "pop") });
      T(s, h, { x: x + 0.25, y: y + 1.1, w: 2.3, h: 0.42, fontSize: 16, bold: true, color: NAVY, objectName: nm(g, "pop") });
      T(s, t, { x: x + 0.25, y: y + 1.52, w: 2.25, h: 0.85, fontSize: 12, color: X.dk2, valign: "top", objectName: nm(g, "pop") });
    });
    const g = grp();
    box(s, M + 0.1, 6.05, 11.95, 0.65, { fill: NAVY, r: 0.33, so: 0.2, name: nm(g) });
    s.addShape(pres.shapes.OVAL, { x: M + 0.22, y: 6.13, w: 0.49, h: 0.49, fill: { color: AMBER }, line: { color: "FDE68A", width: 2 }, objectName: nm(g, "pulse") });
    icon(s, "FaLightbulb", M + 0.34, 6.25, 0.25, nm(g, "pulse"));
    T(s, [{ text: "Главное: ", options: { bold: true, color: AMBER } }, { text: "модель учится на реальных новых постановках, а не на товарах, которые уже стоят", options: { color: C.background1 } }], { x: M + 0.9, y: 6.05, w: 11.05, h: 0.65, fontSize: 14, valign: "middle", objectName: nm(g) });
    s.addNotes("ТП каждый месяц решает, что и куда поставить, и ошибиться можно в обе стороны. Мы решали задачу в четыре шага: чистим данные, считаем прогноз, делим точки на категории и даём план. Главное: модель учится на реальных новых постановках. (~50 сек)");
  };

  // ---------- 3 ----------
  S[3] = () => {
    const s = content("Как мы решаем: от отгрузок к готовому плану", "Steps");
    const cols = [C.accent1, TEAL, AMBER, VIOLET];
    const st = [["FaBroom", "Чистим данные", "Убираем повторы и чиним неверные количества"], ["FaChartLine", "Прогноз", "Сколько штук в месяц продаст товар в новой точке"],
      ["FaLayerGroup", "Делим точки", "6 категорий по каждому товару и отдельно сети"], ["FaListCheck", "Даём план", "До 15 постановок на ТП и список «не возить»"]];
    st.forEach(([ic, h, t], i) => {
      const x = M + 0.1 + i * 3.05, y = i % 2 ? 2.7 : 1.5, g = grp();
      box(s, x, y, 2.75, 2.95, { r: 0.2, so: 0.28, name: nm(g) }); 
      s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.3, w: 0.85, h: 0.85, fill: { color: cols[i] }, line: { type: "none" }, shadow: sh(0.25, 10, 4), objectName: nm(g) });
      icon(s, ic, x + 0.53, y + 0.53, 0.4, nm(g));
      T(s, "Шаг " + (i + 1), { x: x + 1.4, y: y + 0.45, w: 1.2, h: 0.5, fontSize: 12, bold: true, color: cols[i], align: "right", objectName: nm(g) });
      T(s, h, { x: x + 0.3, y: y + 1.4, w: 2.25, h: 0.45, fontSize: 17, bold: true, color: NAVY, objectName: nm(g) });
      T(s, t, { x: x + 0.3, y: y + 1.88, w: 2.2, h: 0.95, fontSize: 12.5, color: X.dk2, valign: "top", objectName: nm(g) });
    });
    const g = grp();
    box(s, M + 0.1, 5.95, 11.95, 0.7, { fill: NAVY, r: 0.35, so: 0.2, name: nm(g) });
    s.addShape(pres.shapes.OVAL, { x: M + 0.25, y: 6.05, w: 0.5, h: 0.5, fill: { color: AMBER }, line: { color: "FDE68A", width: 2 }, objectName: nm(g, "pulse") });
    icon(s, "FaLightbulb", M + 0.37, 6.17, 0.26, nm(g, "pulse"));
    T(s, [{ text: "Главное: ", options: { bold: true, color: AMBER } }, { text: "модель учится на реальных новых постановках, а не на товарах, которые уже стоят", options: { color: C.background1 } }], { x: M + 0.95, y: 5.95, w: 11, h: 0.7, fontSize: 14, valign: "middle", objectName: nm(g) });
    s.addNotes("Работали в четыре шага. Важный момент: модель учили на реальных новых постановках из val_pairs, а не на товарах, которые уже стоят. Почему, покажем дальше. (~30 сек)");
  };

  // ---------- 5 ----------
  S[5] = () => {
    const s = content("В новых точках товар продаётся хуже");
    let g = grp();
    box(s, M, 1.45, 6.2, 5.1, { name: nm(g) });
    s.addChart(pres.charts.BAR3D, [{ name: "Где товар уже стоит", labels: ["Продажи"], values: [100] }, { name: "Новая постановка", labels: ["Продажи"], values: [45] }], {
      x: M + 0.2, y: 1.6, w: 5.8, h: 4.85, barDir: "col", barGrouping: "clustered", ...v3d, barGapWidthPct: 60, chartColors: [TEAL, AMBER], ...chartBase, dataLabelFormatCode: '0"%"',
      showLegend: true, legendPos: "b", legendFontSize: 12, legendColor: X.dk2, catAxisHidden: true, showTitle: true, title: "Продажи на 2–3-й месяц, % от уже стоящих", objectName: nm(g, "chartS") });
    g = grp();
    box(s, 7.1, 1.45, 5.63, 2.35, { fill: NAVY, so: 0.25, name: nm(g) });
    T(s, "в 2,2 раза", { x: 7.45, y: 1.6, w: 5.1, h: 1.2, fontSize: 60, bold: true, color: AMBER, objectName: nm(g) });
    T(s, "меньше продаёт новая постановка, чем точки, где товар уже стоит", { x: 7.45, y: 2.85, w: 5.0, h: 0.8, fontSize: 14, color: C.background1, valign: "top", objectName: nm(g) });
    [["Почему", "ТП ставил товар туда, где ждал хороших продаж. Если учиться на таких точках, прогноз будет завышен.", CORAL], ["Что мы сделали", "Учим модель на 2 000 реальных новых постановках. Базовое решение завышает продажи в 1,38 раза, наше нет.", TEAL]]
      .forEach(([h, t, c], i) => {
        g = grp(); const y = 4.0 + i * 1.3;
        T(s, h.toUpperCase(), { x: 7.15, y: y - 0.05, w: 5.5, h: 0.42, fontSize: 19, bold: true, italic: true, fontFace: "Georgia", color: c, objectName: nm(g) });
        T(s, t, { x: 7.15, y: y + 0.4, w: 5.55, h: 0.85, fontSize: 13, color: C.text1, valign: "top", objectName: nm(g) });
      });
    source(s);
    s.addNotes("Главная находка. Где товар уже стоит, его берут в 2,2 раза больше, чем в новой точке. Это перекос выбора: ТП ставил товар туда, где ожидал успеха. Поэтому учимся на реальных постановках. (~40 сек)");
  };

  // ---------- 6 ----------
  S[6] = () => {
    const s = content("Похожие товары помогают, а похожие магазины нет");
    [["FaXmark", "D9363E", "FDECEC", "Похожие магазины", "помогли только для 4 товаров из 40"], ["FaCheck", TEAL_D, "DDF4F1", "Похожие товары", "ошибка снизилась с 1,65 до 1,60"]].forEach(([ic, col, bg, h, t], i) => {
      const g = grp(), x = M + i * 6.17;
      box(s, x, 1.4, 5.95, 1.0, { fill: bg, noShadow: true, name: nm(g) });
      s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: 1.62, w: 0.56, h: 0.56, fill: { color: col }, line: { type: "none" }, objectName: nm(g) });
      icon(s, ic, x + 0.39, 1.76, 0.28, nm(g));
      T(s, [{ text: h + ": ", options: { bold: true, color: C.text1 } }, { text: t, options: { color: X.dk2 } }], { x: x + 1.0, y: 1.4, w: 4.8, h: 1.0, fontSize: 14, valign: "middle", objectName: nm(g) });
    });
    const tc = { "АЗС": AMBER, "Супермаркет": TEAL, "У дома": CORAL };
    [["Энергетик 0,45 л", ["АЗС", "Супермаркет", "У дома"], [136, 22, 10]], ["Кола 1,5 л", ["Супермаркет", "У дома", "АЗС"], [90, 12, 2]]].forEach(([t, L, V], i) => {
      const g = grp(), x = M + i * 6.17;
      box(s, x, 2.65, 5.95, 3.95, { name: nm(g) });
      T(s, [{ text: t, options: { bold: true, color: NAVY } }, { text: "  штук в месяц", options: { color: MUTED, fontSize: 11 } }], { x: x + 0.3, y: 2.8, w: 5.3, h: 0.4, fontSize: 15, objectName: nm(g) });
      s.addChart(pres.charts.BAR, [{ name: t, labels: L, values: V }], { x: x + 0.2, y: 3.3, w: 5.55, h: 3.2, barDir: "col", barGapWidthPct: 55, chartColors: L.map((l) => tc[l]), ...chartBase, dataLabelPosition: "outEnd", dataLabelFontSize: 13, catAxisLabelFontSize: 12, showLegend: false, showTitle: false, valAxisMaxVal: Math.max(...V) * 1.18, catAxisLineShow: false, objectName: nm(g, "chart") });
    });
    source(s, "медиана продаж новой постановки по типу точки, val_pairs. Важна не площадь, а кто ходит в магазин");
    s.addNotes("Кейс прямо просит проверить идею «похожие точки продают похожее». Для магазинов она почти не работает. Работают похожие товары: точка, которая берёт один энергетик, возьмёт и второй. И у каждого товара своё место: энергетик на заправке, большая кола в супермаркете. (~40 сек)");
  };

  // ---------- 7 ----------
  S[7] = () => {
    const s = content("Ошибка 1,60 против 2,56 у базового решения");
    let g = grp();
    box(s, M, 1.45, 8.3, 5.1, { name: nm(g) });
    const D = [["Импульс", 1.45, 2.19], ["Корма", 1.88, 3.86], ["Напитки", 1.54, 2.52], ["Снеки", 1.52, 2.36], ["Шоколад", 1.61, 2.19]];
    const x0 = M + 1.75, full = 5.2, max = 4.0;
    D.forEach(([name, a, b], i) => {
      const g2 = grp(), y = 2.2 + i * 0.84;
      T(s, name, { x: M + 0.3, y, w: 1.4, h: 0.62, fontSize: 13, bold: true, color: NAVY, valign: "middle", objectName: nm(g2) });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x0, y: y + 0.04, w: full * a / max, h: 0.25, rectRadius: 0.12, fill: { color: TEAL }, line: { type: "none" }, objectName: nm(g2, "chartL") });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x0, y: y + 0.34, w: full * b / max, h: 0.25, rectRadius: 0.12, fill: { color: CORAL }, line: { type: "none" }, objectName: nm(g2, "chartL") });
      T(s, String(a.toFixed(2)).replace(".", ","), { x: x0 + full * a / max + 0.08, y: y - 0.02, w: 0.7, h: 0.35, fontSize: 11, bold: true, color: TEAL_D, objectName: nm(g2) });
      T(s, String(b.toFixed(2)).replace(".", ","), { x: x0 + full * b / max + 0.08, y: y + 0.28, w: 0.7, h: 0.35, fontSize: 11, bold: true, color: "D9363E", objectName: nm(g2) });
    });
    T(s, [{ text: "● ", options: { color: TEAL } }, { text: "наша модель     ", options: { color: X.dk2 } }, { text: "● ", options: { color: CORAL } }, { text: "базовое решение     ", options: { color: X.dk2 } }, { text: "короче полоска, точнее прогноз", options: { color: MUTED, italic: true } }],
      { x: M + 0.3, y: 1.62, w: 7.7, h: 0.4, fontSize: 11.5, objectName: nm(g) });
    [["1,60", "2,56", "в среднем по всем парам"], ["1,66", "2,36", "для новых точек с короткой историей"]].forEach(([n, b, h], i) => {
      g = grp(); const y = 1.45 + i * 2.6;
      box(s, 9.15, y, 3.58, 2.45, { fill: i ? C.background1 : NAVY, name: nm(g) });
      T(s, h, { x: 9.45, y: y + 0.2, w: 3.05, h: 0.5, fontSize: 12, bold: true, color: i ? X.dk2 : "C7D7F5", objectName: nm(g) });
      T(s, n, { x: 9.45, y: y + 0.7, w: 1.8, h: 0.9, fontSize: 40, bold: true, color: TEAL, objectName: nm(g) });
      T(s, [{ text: "у базы\n", options: { fontSize: 10, color: i ? MUTED : "9FB4DE" } }, { text: b, options: { fontSize: 20, bold: true, color: CORAL, strike: "sngStrike" } }], { x: 11.3, y: y + 0.82, w: 1.3, h: 0.8, valign: "top", objectName: nm(g) });
      const full = 3.0, ours = full * (+n.replace(",", ".")) / (+b.replace(",", "."));
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.45, y: y + 1.85, w: full, h: 0.16, rectRadius: 0.08, fill: { color: i ? "FDE2DE" : "3A2F4F" }, line: { type: "none" }, objectName: nm(g) });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.45, y: y + 1.85, w: ours, h: 0.16, rectRadius: 0.08, fill: { color: TEAL }, line: { type: "none" }, objectName: nm(g, "chartL") });
    });
    source(s, "2 000 пар val_pairs, 5 частей по точкам: модель ни разу не видела точку, на которой её проверяли");
    s.addNotes("Проверяли на 2000 парах с известным ответом, на точках, которых модель не видела. В среднем ошибаемся в 1,6 раза, базовое решение в 2,56. Лучше во всех группах, хуже всего с кормами. (~40 сек)");
  };

  // ---------- 8 ----------
  S[8] = () => {
    const s = content("6 категорий точек по каждому товару плюс сети");
    let g = grp();
    box(s, M, 1.45, 6.6, 5.1, { name: nm(g) });
    s.addChart(pres.charts.BAR, [{ name: "шт/мес", labels: ["A", "B", "C", "D", "E", "F", "Сети"], values: [58, 27, 17, 12, 8, 5, 178] }], {
      x: M + 0.2, y: 1.55, w: 6.2, h: 4.9, barDir: "col", barGapWidthPct: 45, chartColors: [TEAL_D, TEAL, "2DD4BF", "5EEAD4", "99F6E4", "CCFBF1", AMBER], ...chartBase, dataLabelPosition: "outEnd",
      showLegend: false, showTitle: true, title: "Энергетик 0,45 л: прогноз по категориям, шт/мес", objectName: nm(g, "chart") });
    g = grp();
    box(s, 7.45, 1.45, 5.28, 2.85, { name: nm(g) });
    s.addChart(pres.charts.LINE, [{ name: "Ошибка", labels: ["1", "3", "4", "5", "6"], values: [1.92, 1.64, 1.60, 1.57, 1.55] }], {
      x: 7.55, y: 1.55, w: 5.08, h: 2.65, chartColors: [CORAL], lineSize: 4, lineDataSymbol: "circle", lineDataSymbolSize: 10, ...chartBase, dataLabelPosition: "t", dataLabelFormatCode: "0.00",
      valAxisMinVal: 1.4, valAxisMaxVal: 2.05, showLegend: false, showTitle: true, title: "Без категорий 1,92, с 6 категориями 1,55", objectName: nm(g, "chartL") });
    [["A", "самые сильные точки, часто АЗС", TEAL_D], ["F", "самые слабые, часто магазины у дома", "5EEAD4"], ["Сети", "отдельная категория, берут больше всех", AMBER]].forEach(([k, t, c], i) => {
      g = grp(); const y = 4.5 + i * 0.62;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.45, y, w: 0.9, h: 0.48, rectRadius: 0.12, fill: { color: c }, line: { type: "none" }, objectName: nm(g) });
      T(s, k, { x: 7.45, y, w: 0.9, h: 0.48, fontSize: 13, bold: true, color: i === 1 ? NAVY : C.background1, align: "center", valign: "middle", objectName: nm(g) });
      T(s, t, { x: 8.5, y, w: 4.2, h: 0.48, fontSize: 12.5, color: C.text1, valign: "middle", objectName: nm(g) });
    });
    source(s);
    s.addNotes("Категории строим отдельно для каждого товара: одна точка может быть A по энергетику и F по шоколаду. Пробовали от 1 до 6 категорий, лучше всего 6. (~30 сек)");
  };

  // ---------- 9 ----------
  S[9] = () => {
    const s = content("Сети: 5% точек и больше половины оборота");
    const cx = 4.4, cy = 3.98, cw = 2.7, ch = 1.9;
    let g = grp();
    box(s, cx - cw / 2, cy - ch / 2, cw, ch, { fill: NAVY, r: 0.22, so: 0.3, name: nm(g, "zoom") });
    T(s, [{ text: "1,05 млрд ₸", options: { bold: true, fontSize: 24, color: C.background1, breakLine: true } }, { text: "оборот всех точек за месяц", options: { fontSize: 11, color: "C7D7F5" } }], { x: cx - cw / 2, y: cy - ch / 2, w: cw, h: ch, align: "center", valign: "middle", objectName: nm(g) });
    const tiles = [["Сети", 56, AMBER, 0, 0], ["Магазины у дома", 15, CORAL, 1, 0], ["Продуктовые", 12, TEAL, 1, 1], ["Супермаркеты", 7, VIOLET, 1, 2], ["АЗС", 6, "FB923C", 0, 1], ["Прочие", 3, GREY, 0, 2]];
    const tw = 2.35, th = 1.45, ys = [1.45, 3.25, 5.05];
    tiles.forEach(([name, p, c, side, row]) => {
      g = grp();
      const x = side ? 6.15 : M, y = ys[row], big = p > 50;
      const ex = side ? x : x + tw, ey = y + th / 2, sx = side ? cx + cw / 2 : cx - cw / 2;
      s.addShape(pres.shapes.LINE, { x: Math.min(sx, ex), y: Math.min(cy, ey), w: Math.abs(ex - sx), h: Math.max(0.001, Math.abs(ey - cy)), flipV: ey < cy !== (ex < sx), line: { color: "BFDBFE", width: 1.5, dashType: "dash" }, objectName: nm(g) });
      box(s, x, y, tw, th, { fill: big ? c : C.background1, r: 0.16, so: big ? 0.25 : 0.1, name: nm(g) });
      T(s, p + "%", { x: x + 0.25, y: y + 0.12, w: 1.6, h: 0.6, fontSize: big ? 30 : 24, bold: true, color: big ? C.background1 : c, objectName: nm(g) });
      T(s, name, { x: x + 0.25, y: y + 0.72, w: tw - 0.4, h: 0.32, fontSize: 12, bold: true, color: big ? C.background1 : NAVY, objectName: nm(g) });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.25, y: y + 1.1, w: tw - 0.5, h: 0.12, rectRadius: 0.06, fill: { color: big ? "FCD34D" : "EEF2F7" }, line: { type: "none" }, objectName: nm(g) });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.25, y: y + 1.1, w: Math.max(0.08, (tw - 0.5) * p / 56), h: 0.12, rectRadius: 0.06, fill: { color: big ? C.background1 : c }, line: { type: "none" }, objectName: nm(g, "chartL") });
    });
    g = grp();
    box(s, 8.85, 1.45, 3.88, 5.05, { name: nm(g) });
    s.addShape(pres.shapes.OVAL, { x: 9.15, y: 1.75, w: 0.7, h: 0.7, fill: { color: AMBER }, line: { type: "none" }, objectName: nm(g) });
    icon(s, "FaBuilding", 9.32, 1.92, 0.36, nm(g));
    T(s, "Поэтому сети считаем отдельно", { x: 9.15, y: 2.65, w: 3.4, h: 0.8, fontSize: 17, bold: true, color: NAVY, valign: "top", objectName: nm(g) });
    T(s, [{ text: "Модель занижала продажи сетей: ", options: { color: X.dk2 } }, { text: "ошибка 2,29", options: { bold: true, color: CORAL } }, { text: ". Для них считаем проще: обычные продажи товара в точках того же типа, умноженные на силу этой сети и уменьшенные на поправку, посчитанную только по сетям. Ошибка стала ", options: { color: X.dk2 } }, { text: "1,52", options: { bold: true, color: TEAL_D } }, { text: ".", options: { color: X.dk2 } }],
      { x: 9.15, y: 3.55, w: 3.35, h: 2.7, fontSize: 13, valign: "top", objectName: nm(g) });
    source(s, "сумма отгрузок за 12 месяцев, в среднем за месяц, по типам точек. Полоска: доля относительно сетей");
    s.addNotes("Больше половины денег дают сети, это всего 5% точек. Модель их занижала, поэтому для сетей сделали отдельное правило. Проверено оно всего на 18 парах, это мы честно отмечаем. (~25 сек)");
  };

  // ---------- 10 ----------
  S[10] = () => {
    const s = content("План для каждого ТП: что везти и куда не возить");
    {
      let g = grp();
      box(s, M, 1.4, 2.9, 1.1, { r: 0.16, name: nm(g) });
      T(s, [{ text: "450", options: { bold: true, fontSize: 24, color: C.accent1, breakLine: true } }, { text: "постановок, до 15 на ТП", options: { fontSize: 10.5, color: X.dk2 } }], { x: M + 0.25, y: 1.4, w: 2.55, h: 1.1, valign: "middle", objectName: nm(g) });
      g = grp();
      box(s, 3.7, 1.4, 5.93, 1.1, { fill: NAVY, r: 0.16, so: 0.25, name: nm(g) });
      T(s, [{ text: "+59 млн ₸  ", options: { bold: true, fontSize: 34, color: "5EEAD4" } }, { text: "в месяц по оценке модели", options: { fontSize: 13, color: C.background1 } }], { x: 4.0, y: 1.4, w: 5.5, h: 1.1, valign: "middle", objectName: nm(g) });
      g = grp();
      box(s, 9.83, 1.4, 2.9, 1.1, { r: 0.16, name: nm(g) });
      T(s, [{ text: "81%", options: { bold: true, fontSize: 24, color: "C2780B", breakLine: true } }, { text: "от идеального выбора", options: { fontSize: 10.5, color: X.dk2 } }], { x: 10.08, y: 1.4, w: 2.55, h: 1.1, valign: "middle", objectName: nm(g) });
    }
    let g = grp();
    T(s, [{ text: "Пример: ", options: { color: MUTED } }, { text: "Айгерим, ТП R01", options: { bold: true, color: NAVY } }], { x: M, y: 2.7, w: 6, h: 0.4, fontSize: 14, objectName: nm(g) });
    const col = (x, head, c, bg, ic, rows) => {
      g = grp();
      if (ic === "FaTruck") { const g3 = grp(); icon(s, "FaTruck_t", x, 3.18, 0.55, nm(g3, "drive")); }
      else { s.addShape(pres.shapes.OVAL, { x, y: 3.2, w: 0.5, h: 0.5, fill: { color: c }, line: { type: "none" }, objectName: nm(g) }); icon(s, ic, x + 0.12, 3.32, 0.26, nm(g)); }
      T(s, head, { x: x + 0.65, y: 3.2, w: 4, h: 0.5, fontSize: 16, bold: true, color: c, valign: "middle", objectName: nm(g) });
      rows.forEach(([a, b, v], i) => {
        g = grp(); const y = 3.9 + i * 0.9;
        box(s, x, y, 5.95, 0.78, { fill: C.background1, r: 0.14, so: 0.07, name: nm(g) });
        T(s, [{ text: a, options: { bold: true, color: C.text1, breakLine: true } }, { text: b, options: { color: MUTED, fontSize: 10.5 } }], { x: x + 0.3, y, w: 3.3, h: 0.78, fontSize: 12.5, valign: "middle", objectName: nm(g) });
        T(s, v, { x: x + 3.55, y, w: 2.25, h: 0.78, fontSize: 12.5, bold: true, color: c, align: "right", valign: "middle", objectName: nm(g) });
      });
    };
    col(M, "Поставить", TEAL_D, "CCFBF1", "FaTruck", [["Корм для собак 1 кг", "Сеть O2947", "362 шт · 684 тыс ₸"], ["Корм для кошек премиум", "Сеть O2947", "789 шт · 466 тыс ₸"], ["Корм для собак 1 кг", "Сеть O2664", "190 шт · 359 тыс ₸"]]);
    col(6.78, "Не возить", "D9363E", "FDECEC", "FaBan", [["Энергетик 0,25 л", "O0027 · обычно раз в 42 дня", "127 дн. без заказа"], ["Тёмный шоколад", "O0087 · был один завоз", "327 дн. без заказа"]]);
    source(s, "ставим, если партия уйдёт за 2 месяца с вероятностью от 70%. У каждой строки plan.csv есть причина для ТП");
    s.addNotes("Вот как это видит ТП: что поставить, сколько штук и тенге ждать, и куда не возить, с причиной. Всего у Айгерим 15 постановок на 3,2 млн ₸ в месяц. На известных ответах наш выбор берёт 81% от максимально возможного. (~45 сек)");
  };

  // ---------- 11 ----------
  S[11] = () => {
    const s = content("Где модель ошибается");
    let g = grp();
    T(s, "Мы сами показываем слабые места, чтобы было понятно, где решению можно доверять, а где нужна осторожность.", { x: M, y: 1.3, w: 11.5, h: 0.6, fontSize: 13, color: X.dk2, objectName: nm(g) });
    [["1,88", "Корма для животных", "Самая неточная группа. Корм берут там, где живут хозяева питомцев, а этих данных в выгрузке нет.", CORAL, "FaPaw"],
      ["18", "пар для проверки сетей", "Правило для сетей проверено на малой выборке, а в плане сетей много. Это наш главный риск.", AMBER, "FaBuilding"],
      ["≈ 20", "проверок идей", "Идеи выбирали на тех же 2 000 парах, поэтому на скрытых данных ошибка может быть чуть выше 1,60.", VIOLET, "FaFlask"]]
      .forEach(([n, h, t, c, ic], i) => {
        g = grp(); const x = M + i * 4.1;
        box(s, x, 2.1, 3.9, 3.0, { r: 0.2, name: nm(g) });
        T(s, n, { x: x + 0.3, y: 2.25, w: 2.8, h: 1.05, fontSize: 56, bold: true, color: c, valign: "middle", objectName: nm(g) });
        s.addImage({ data: IC[ic + "_b"], x: x + 3.1, y: 2.45, w: 0.45, h: 0.45, objectName: nm(g) });
        T(s, h, { x: x + 0.35, y: 3.35, w: 3.3, h: 0.42, fontSize: 16, bold: true, color: NAVY, objectName: nm(g) });
        T(s, t, { x: x + 0.35, y: 3.8, w: 3.25, h: 1.15, fontSize: 12, color: X.dk2, valign: "top", objectName: nm(g) });
      });
    g = grp();
    box(s, M, 5.4, W - 2 * M, 0.62, { fill: PALE, noShadow: true, r: 0.31, name: nm(g) });
    T(s, "Остальная ошибка во многом случайна: точки заказывают целыми партиями раз в 1–3 недели. Из 14 идей, которые мы пробовали, заметно помогли две.", { x: M + 0.35, y: 5.4, w: 11.5, h: 0.62, fontSize: 12, color: NAVY, valign: "middle", objectName: nm(g) });
    s.addNotes("Слабые места: корма, сети с малой выборкой и то, что val мы использовали для выбора идей. Остальная ошибка во многом случайна, точки заказывают партиями. (~35 сек)");
  };

  // ---------- 12 ----------
  S[12] = () => {
    const s = content("Как пользоваться каждый месяц", "Steps");
    const cols = [C.accent1, TEAL, AMBER, VIOLET];
    const R = [["FaLayerGroup", "Делить точки", "6 категорий по каждому товару, сети отдельно. Пересчитывать раз в месяц."], ["FaCalculator", "Поправка", "Продажи там, где товар уже стоит, делить на 2,2."],
      ["FaStore", "Новые точки", "Опираться на тип, площадь и район, пока нет 3 месяцев истории."], ["FaBan", "Не возить", "Нет заказа дольше трёх обычных интервалов, минимум 6 недель."]];
    R.forEach(([ic, h, t], i) => {
      const x = M + 0.1 + i * 3.05, y = i % 2 ? 2.6 : 1.45, g = grp();
      box(s, x, y, 2.75, 2.85, { r: 0.2, so: 0.28, name: nm(g, "pop") });
      s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.3, w: 0.8, h: 0.8, fill: { color: cols[i] }, line: { type: "none" }, shadow: sh(0.25, 10, 4), objectName: nm(g, "pop") });
      icon(s, ic, x + 0.51, y + 0.51, 0.38, nm(g, "pop"));
      T(s, "Правило " + (i + 1), { x: x + 1.3, y: y + 0.45, w: 1.3, h: 0.5, fontSize: 11, bold: true, color: cols[i], align: "right", objectName: nm(g, "pop") });
      T(s, h, { x: x + 0.3, y: y + 1.3, w: 2.25, h: 0.45, fontSize: 16, bold: true, color: NAVY, objectName: nm(g, "pop") });
      T(s, t, { x: x + 0.3, y: y + 1.78, w: 2.2, h: 0.95, fontSize: 12, color: X.dk2, valign: "top", objectName: nm(g, "pop") });
    });
    const g = grp();
    T(s, [{ text: "Спасибо!  ", options: { bold: true, color: C.accent1, fontSize: 15 } }, { text: "Код и все файлы решения лежат в приложении ниже.", options: { color: X.dk2 } }], { x: M + 0.1, y: 6.15, w: 11.3, h: 0.45, fontSize: 12, valign: "middle", objectName: nm(g) });
    s.addNotes("Четыре правила, которыми аналитик может пользоваться и без модели. Спасибо! Код и файлы в приложении, готовы ответить на вопросы. (~35 сек)");
  };
  return S;
};
