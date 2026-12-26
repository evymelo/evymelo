// Gera o card de linguagens (480x200), em versão clara e escura (<saida>.svg e <saida>-dark.svg).
// Uso: node langs-card.mjs <usuario> <arquivo-saida.svg>   (usa GITHUB_TOKEN se existir)
import { writeFileSync } from "node:fs";
import { TEMAS, flor, mista, olho, svg, txt } from "./base.mjs";

const [user = "evymelo", out = "dist/langs-card.svg"] = process.argv.slice(2);
const MAX = 6;
const C = {
  bg: "#fff5f7", border: "#ffc2d4", title: "#d6567a", text: "#9b3a52", soft: "#c27a8e", track: "#ffe4ec",
  langs: ["#d6567a", "#ff8fab", "#ffb6c1", "#e7a1b4", "#c27a8e", "#ffd6e0"],
};
const headers = { "User-Agent": "langs-card", Accept: "application/vnd.github+json" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
const get = async (u) => {
  const r = await fetch(u, { headers });
  if (!r.ok) throw new Error(`${r.status} em ${u}`);
  return r.json();
};

const repos = (await get(`https://api.github.com/users/${user}/repos?per_page=100&type=owner`)).filter((r) => !r.fork);
const bytes = {};
for (const r of repos) {
  for (const [lang, n] of Object.entries(await get(r.languages_url))) bytes[lang] = (bytes[lang] || 0) + n;
}
const sum = Object.values(bytes).reduce((a, b) => a + b, 0) || 1;
let list = Object.entries(bytes).sort((a, b) => b[1] - a[1]).map(([name, n]) => ({ name, pct: (100 * n) / sum }));
if (list.length > MAX) {
  const rest = list.slice(MAX - 1).reduce((a, l) => a + l.pct, 0);
  list = [...list.slice(0, MAX - 1), { name: "outras", pct: rest }];
}

const W = 480, H = 200, X0 = 26, X1 = 454, col = (X1 - X0) / 2;
for (const t of ["light", "dark"]) {
  const T = TEMAS[t];
  let x = X0, barra = "";
  list.forEach((l, i) => {
    const w = ((X1 - X0) * l.pct) / 100;
    barra += `<rect class="enche" style="animation-delay:${(i * 0.1).toFixed(1)}s" x="${x.toFixed(1)}" y="82" width="${Math.max(w, 1).toFixed(1)}" height="10" fill="${T.series[i]}"/>`;
    x += w;
  });
  const itens = list.map((l, i) => {
    const cx = X0 + (i % 2) * (col + 10), cy = 122 + Math.floor(i / 2) * 26;
    return `<circle cx="${cx + 5}" cy="${cy - 5}" r="5" fill="${T.series[i]}" stroke="${T.texto}" stroke-opacity=".3"/>` + txt(cx + 18, cy, l.name, 14.5, T.texto, "sansb") + txt(cx + col - 10, cy, l.pct.toFixed(1).replace(".", ",") + "%", 13.5, T.suave, "sansb", { a: "e" });
  }).join("");
  writeFileSync(t === "light" ? out : out.replace(/\.svg$/, "-dark.svg"), svg(W, H, flor(446, 34, 17, { gira: true }) + olho(X0, 34, "Linguagens", T.suave, 11) +
    mista(X0, 66, 21, [["A ", "serif", T.texto], ["paleta", "ital", T.destaque], [" do meu código", "serif", T.texto]]) +
    `<clipPath id="r"><rect x="${X0}" y="82" width="${X1 - X0}" height="10" rx="5"/></clipPath><g clip-path="url(#r)"><rect x="${X0}" y="82" width="${X1 - X0}" height="10" fill="${T.trilho}"/>${barra}</g>` + itens,
    { t, papel: T.papel2, alt: "linguagens mais usadas" }));
}
console.log(`ok: ${list.map((l) => `${l.name} ${l.pct.toFixed(1)}%`).join(", ")} -> ${out}`);
