const sharp = require("sharp");
const React = require("react");
const RDS = require("react-dom/server");
const fa = require("react-icons/fa6");
const fs = require("fs");
const OUT = __dirname + "/assets3";
fs.mkdirSync(OUT, { recursive: true });
const png = (svg, f, w, h) => sharp(Buffer.from(svg)).resize(w, h).png().toFile(OUT + "/" + f);

// светлый фон: точечный орнамент в углах и мягкое голубое пятно
function dots(x0, y0, cols, rows, step, r, color, fade) {
  let s = "";
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const op = fade ? Math.max(0, 1 - (i + j) / (cols + rows) * 1.6) * 0.5 : 0.35;
    if (op > 0.02) s += `<circle cx="${x0 + i * step}" cy="${y0 + j * step}" r="${r}" fill="${color}" opacity="${op.toFixed(2)}"/>`;
  }
  return s;
}
const light = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><defs>
<radialGradient id="a" cx="95%" cy="0%" r="55%"><stop offset="0" stop-color="#93C5FD" stop-opacity=".35"/><stop offset="1" stop-color="#93C5FD" stop-opacity="0"/></radialGradient></defs>
<rect width="1920" height="1080" fill="#F5F8FF"/><rect width="1920" height="1080" fill="url(#a)"/>
<g transform="translate(1920,0) scale(-1,1)">${dots(30, 30, 14, 8, 26, 3, "#2563EB", true)}</g>
${dots(30, 1050, 1, 1, 26, 0, "#2563EB", true)}</svg>`;

// фон для шагов: тот же + пунктирная «дорога» через слайд
let sgrid = ""; for (let x = 0; x <= 1920; x += 60) sgrid += `<line x1="${x}" y1="0" x2="${x}" y2="1080" stroke="#2563EB" stroke-opacity=".05"/>`; for (let y = 0; y <= 1080; y += 60) sgrid += `<line x1="0" y1="${y}" x2="1920" y2="${y}" stroke="#2563EB" stroke-opacity=".05"/>`;
const steps = light.replace("</svg>", `<rect width="1920" height="1080" fill="#1E3A8A" opacity=".06"/><radialGradient id="vg" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#0B1F4B" stop-opacity="0"/><stop offset="1" stop-color="#0B1F4B" stop-opacity=".16"/></radialGradient><rect width="1920" height="1080" fill="url(#vg)"/>` + sgrid + `<path d="M80 760 C 380 560, 520 900, 820 700 S 1260 520, 1500 720 S 1800 820, 1880 640" fill="none" stroke="#2563EB" stroke-opacity=".28" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/></svg>`);

// тёмный фон: тонкая сетка и свечение
let grid = "";
for (let x = 0; x <= 1920; x += 80) grid += `<line x1="${x}" y1="0" x2="${x}" y2="1080" stroke="#FFFFFF" stroke-opacity=".04"/>`;
for (let y = 0; y <= 1080; y += 80) grid += `<line x1="0" y1="${y}" x2="1920" y2="${y}" stroke="#FFFFFF" stroke-opacity=".04"/>`;
const dark = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><defs>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#071537"/><stop offset="1" stop-color="#0F2E7A"/></linearGradient>
<radialGradient id="a" cx="78%" cy="40%" r="50%"><stop offset="0" stop-color="#3B82F6" stop-opacity=".45"/><stop offset="1" stop-color="#3B82F6" stop-opacity="0"/></radialGradient></defs>
<rect width="1920" height="1080" fill="url(#g)"/><rect width="1920" height="1080" fill="url(#a)"/>${grid}</svg>`;

// полка магазина
function shelfParts() {
  const W = 700, H = 900;
  const head = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>
  <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E3A8A"/><stop offset="1" stop-color="#172E6E"/></linearGradient>
  <linearGradient id="b1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3B82F6"/><stop offset="1" stop-color="#2563EB"/></linearGradient>
  <linearGradient id="b2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#93C5FD"/><stop offset="1" stop-color="#60A5FA"/></linearGradient>
  <linearGradient id="b3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#38BDF8"/><stop offset="1" stop-color="#0EA5E9"/></linearGradient></defs>`;
  let f = head + `<ellipse cx="350" cy="870" rx="320" ry="22" fill="#0F172A" opacity=".12"/>
  <rect x="40" y="40" width="620" height="820" rx="22" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="6"/>
  <rect x="40" y="40" width="620" height="70" rx="22" fill="url(#wood)"/><rect x="40" y="80" width="620" height="30" fill="url(#wood)"/>
  <text x="350" y="88" font-family="Montserrat, Arial" font-weight="700" font-size="30" fill="#FFFFFF" text-anchor="middle">МАГАЗИН</text>`;
  [330, 560, 790].forEach((y) => { f += `<rect x="60" y="${y}" width="580" height="18" rx="6" fill="url(#wood)"/>`; });
  [[110, 338], [300, 338], [500, 338], [150, 568], [420, 568]].forEach(([x, y]) => { f += `<rect x="${x}" y="${y}" width="64" height="26" rx="5" fill="#FDE68A"/>`; });
  f += `<rect x="480" y="660" width="150" height="128" rx="14" fill="none" stroke="#F05252" stroke-width="5" stroke-dasharray="14 10"/>
  <text x="555" y="742" font-family="Montserrat, Arial" font-weight="800" font-size="64" fill="#F05252" text-anchor="middle">?</text></svg>`;
  let r1 = head;
  [[80, 210, 90, 120, "b1"], [180, 240, 70, 90, "b2"], [260, 200, 100, 130, "b3"], [370, 230, 80, 100, "b1"], [460, 250, 70, 80, "b2"], [540, 215, 80, 115, "b3"]]
    .forEach(([x, y, w, h, c]) => { r1 += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="url(#${c})"/><rect x="${x + 10}" y="${y + 18}" width="${w - 20}" height="14" rx="4" fill="#FFFFFF" opacity=".55"/>`; });
  let r2 = head;
  for (let i = 0; i < 8; i++) { const x = 85 + i * 68, c = ["b1", "b3", "b2"][i % 3];
    r2 += `<rect x="${x + 16}" y="400" width="18" height="30" rx="5" fill="url(#${c})"/><rect x="${x}" y="425" width="50" height="135" rx="16" fill="url(#${c})"/><rect x="${x + 6}" y="470" width="38" height="34" rx="6" fill="#FFFFFF" opacity=".7"/>`; }
  let r3 = head;
  for (let i = 0; i < 5; i++) { const x = 80 + i * 78, c = ["b2", "b1", "b3"][i % 3];
    r3 += `<rect x="${x}" y="680" width="64" height="110" rx="12" fill="url(#${c})"/><ellipse cx="${x + 32}" cy="682" rx="32" ry="9" fill="#FFFFFF" opacity=".5"/>`; }
  return { frame: f, r1: r1 + "</svg>", r2: r2 + "</svg>", r3: r3 + "</svg>" };
}

function iconPng(name, color) {
  return sharp(Buffer.from(RDS.renderToStaticMarkup(React.createElement(fa[name], { color, size: 256 })))).resize(256, 256).png().toBuffer();
}

module.exports = async function () {
  await png(light, "bg_light.png", 1920, 1080);
  await png(steps, "bg_steps.png", 1920, 1080);
  await png(dark, "bg_dark.png", 1920, 1080);
  const sp = shelfParts(); for (const k of Object.keys(sp)) await png(sp[k], "shelf_" + k + ".png", 700, 900);
  const want = { FaTableList: 0, FaCode: 0, FaChartColumn: 0, FaSitemap: 0, FaCopy: 0, FaCalculator: 0, FaFileCircleExclamation: 0, FaRotateLeft: 0, FaStore: 0, FaBan: 0, FaBroom: 0, FaChartLine: 0, FaLayerGroup: 0,
    FaListCheck: 0, FaCircleInfo: 0, FaTruck: 0, FaStoreSlash: 0, FaBoxOpen: 0, FaCheck: 0, FaXmark: 0, FaPaw: 0, FaBuilding: 0, FaFlask: 0, FaUserTie: 0, FaLightbulb: 0 };
  const IC = {};
  for (const n of Object.keys(want)) {
    IC[n] = "image/png;base64," + (await iconPng(n, "#FFFFFF")).toString("base64");
    IC[n + "_b"] = "image/png;base64," + (await iconPng(n, "#2563EB")).toString("base64");
    IC[n + "_r"] = "image/png;base64," + (await iconPng(n, "#E0464A")).toString("base64");
    IC[n + "_t"] = "image/png;base64," + (await iconPng(n, "#0F766E")).toString("base64");
  }
  return IC;
};
