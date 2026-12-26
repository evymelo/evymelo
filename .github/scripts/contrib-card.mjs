// Gera o card de contribuições (480x200), em versão clara e escura (<saida>.svg e <saida>-dark.svg).
// Uso: node contrib-card.mjs <usuario> <arquivo-saida.svg> [contributions.html local]
import { writeFileSync, readFileSync } from "node:fs";
import { TEMAS, flor, olho, svg, txt, mista } from "./base.mjs";

const [user = "evymelo", out = "dist/contrib-card.svg", localHtml] = process.argv.slice(2);
const WEEKS = 26;
const C = {
  bg: "#fff5f7", border: "#ffc2d4", title: "#d6567a", text: "#9b3a52", soft: "#c27a8e",
  bars: ["#ffe4ec", "#ffc2d4", "#ffb6c1", "#ff8fab", "#d6567a"],
};

const html = localHtml
  ? readFileSync(localHtml, "utf8")
  : await (await fetch(`https://github.com/users/${user}/contributions`, { headers: { "User-Agent": "contrib-card" } })).text();

// dia -> contagem, lendo as células e os tooltips do calendário público
const ids = new Map();
for (const m of html.matchAll(/<td[^>]*data-date="([\d-]+)"[^>]*id="([^"]+)"/g)) ids.set(m[2], m[1]);
const days = new Map();
for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
  const date = ids.get(m[1]);
  if (!date) continue;
  const n = m[2].match(/^(\d+)\s+contribution/);
  days.set(date, n ? Number(n[1]) : 0);
}
const dates = [...days.keys()].sort();
const total = [...days.values()].reduce((a, b) => a + b, 0);

// soma por semana (domingo a sábado), últimas WEEKS semanas
const weeks = [];
for (const d of dates) {
  const dt = new Date(d + "T00:00:00Z");
  if (dt.getUTCDay() === 0 || weeks.length === 0) weeks.push({ start: dt, n: 0 });
  weeks[weeks.length - 1].n += days.get(d);
}
const recent = weeks.slice(-WEEKS);
const max = Math.max(1, ...recent.map((w) => w.n));
const best = Math.max(0, ...recent.map((w) => w.n));
const activeWeeks = recent.filter((w) => w.n > 0).length;

const W = 480, H = 200, X0 = 26, X1 = 454, Y0 = 92, Y1 = 162;
const slot = (X1 - X0) / recent.length, bw = Math.max(4, slot - 5);
const months = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

for (const t of ["light", "dark"]) {
  const T = TEMAS[t];
  let corpo = flor(446, 34, 17, { gira: true }) + olho(X0, 34, "Contribuições", T.suave, 11) +
    mista(X0, 66, 21, [[String(total), "ital", T.destaque], [" no último ano", "serif", T.texto]]) +
    txt(X1, 66, `${activeWeeks} de ${recent.length} semanas ativas`, 13, T.suave, "sansb", { a: "e" });
  let ultimo = -1, fim = -99;
  recent.forEach((w, i) => {
    const x = X0 + i * slot + (slot - bw) / 2;
    const h = w.n === 0 ? 3 : Math.max(8, ((Y1 - Y0) * w.n) / max);
    const nivel = w.n === 0 ? 0 : Math.min(4, 1 + Math.floor((3.999 * w.n) / max));
    corpo += `<rect class="sobe" style="animation-delay:${(i * 0.04).toFixed(2)}s" x="${x.toFixed(1)}" y="${(Y1 - h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(5, h / 2)}" fill="${T.barras[nivel]}"${w.n ? "" : ' opacity=".7"'}/>`;
    const m = w.start.getUTCMonth();
    if (m !== ultimo && i < recent.length - 1) {
      const proximo = recent[i + 1].start.getUTCMonth();
      if (proximo === m && x - fim > 30) { corpo += txt(x, 182, months[m], 11, T.suave, "sansb"); fim = x; }
      ultimo = m;
    }
  });
  writeFileSync(t === "light" ? out : out.replace(/\.svg$/, "-dark.svg"), svg(W, H, corpo, { t, papel: T.papel2, alt: `${total} contribuições no último ano` }));
}
console.log(`ok: ${total} contribuições, ${recent.length} semanas -> ${out}`);
