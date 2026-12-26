// Base visual do README: paleta de cerejeira, letras em traços (Playfair Display e Quicksand), flor e pétalas.
import { readFileSync } from "node:fs";
const F = JSON.parse(readFileSync(new URL("fontes.json", import.meta.url), "utf8"));

export const COR = { orquidea: "#e8e4e7", lilas: "#d3c7cb", malva: "#bbabae", moda: "#9a8a89", sombra: "#5c534a", tinta: "#3b342e" };
export const TEMAS = {
  light: { papel: ["#f4eef1", "#e2dcdf"], papel2: ["#e8e0e4", "#d6cbcf"], borda: "#cdc0c5", texto: "#3b342e", suave: "#6a5f58", destaque: "#5c534a", linha: "#5c534a", trilho: "#c9bdc1", brilho: "#ffffff",
    cheio: "#5c534a", noCheio: "#f4eef1", barras: ["#d3c7cb", "#bbabae", "#9a8a89", "#7a6c68", "#5c534a"], series: ["#5c534a", "#857572", "#a89799", "#c2b1b5", "#3b342e", "#f4eef1"] },
  dark: { papel: ["#453d37", "#2f2924"], papel2: ["#4c433d", "#352e29"], borda: "#5f554d", texto: "#efe9ec", suave: "#c4b6b9", destaque: "#d3c7cb", linha: "#d3c7cb", trilho: "#5f554d", brilho: "#d3c7cb",
    cheio: "#e8e4e7", noCheio: "#3b342e", barras: ["#5f554d", "#7a6c68", "#9a8a89", "#bbabae", "#e8e4e7"], series: ["#e8e4e7", "#bbabae", "#9a8a89", "#7d6f6b", "#d3c7cb", "#5f554d"] },
};

export const largura = (t, s, f = "sans", esp = 0) => {
  const { g, kern, upm } = F[f];
  let x = 0;
  for (let i = 0; i < t.length; i++) x += (g[t[i]] ?? g["-"])[0] + (kern[t[i] + t[i + 1]] || 0);
  return (x * s) / upm + esp * Math.max(0, t.length - 1);
};
// Escreve `t` em (x, y); âncora: s (início), m (meio) ou e (fim).
export const txt = (x, y, t, s, cor, f = "sans", { a = "s", esp = 0, op = 1 } = {}) => {
  const { g, kern, upm } = F[f], k = s / upm, w = largura(t, s, f, esp);
  let cx = x - (a === "m" ? w / 2 : a === "e" ? w : 0), d = "";
  for (let i = 0; i < t.length; i++) {
    const [av, p] = g[t[i]] ?? g["-"];
    if (p) {
      let vez = 0;
      d += p.replace(/-?\d+/g, (n) => { const v = +(vez++ % 2 ? n * k + y : n * k + cx).toFixed(2); return v; });
    }
    cx += (av + (kern[t[i] + t[i + 1]] || 0)) * k + esp;
  }
  return `<path fill="${cor}"${op < 1 ? ` opacity="${op}"` : ""} d="${d}"/>`;
};
// Linha com trechos de estilos diferentes: [[texto, fonte, cor], ...]
export const mista = (x, y, s, partes) => partes.map(([t, f, c]) => { const r = txt(x, y, t, s, c, f); x += largura(t, s, f); return r; }).join("");
export const olho = (x, y, t, cor, s = 11, o = {}) => txt(x, y, t.toUpperCase(), s, cor, "sansb", { esp: s * 0.2, ...o });

const PETALA = "M0-4C-13-12-19-30-9-43L0-37L9-43C19-30 13-12 0-4Z";
export const flor = (x, y, r, { gira = false, abre = false, id = "p" } = {}) =>
  `<g transform="translate(${x} ${y}) scale(${r / 45})"><g${gira ? ' class="gira"' : ""}>` +
  [0, 1, 2, 3, 4].map((i) => `<g transform="rotate(${i * 72})"><path${abre ? ` class="abre" style="animation-delay:${i * 0.14}s"` : ""} d="${PETALA}" fill="url(#${id})" stroke="#9a8a89" stroke-width="${Math.max(0.7, 14 / r)}"/></g>`).join("") +
  [0, 1, 2, 3, 4].map((i) => { const a = (i * 72 * Math.PI) / 180; return `<circle cx="${(Math.sin(a) * 7).toFixed(1)}" cy="${(-Math.cos(a) * 7).toFixed(1)}" r="1.7" fill="#5c534a"/>`; }).join("") +
  `<circle r="3.2" fill="#9a8a89"/></g></g>`;
export const petalaSolta = (x, y, r, giro, cor, op = 0.8) => `<path transform="translate(${x} ${y}) rotate(${giro}) scale(${r / 10})" opacity="${op}" fill="${cor}" d="M-8 0C-6-7 3-8 9-5C8 3 1 8-8 0Z"/>`;
export const caindo = (W, H, n, sem = 7) => {
  let s = sem; const al = () => ((s = (s * 16807) % 2147483647) % 1000) / 1000; al(); al();
  const cores = ["#f4eef1", "#d3c7cb", "#bbabae", "#9a8a89"];
  return Array.from({ length: n }, (_, i) => {
    const x = Math.round(al() * W), d = 13 + al() * 10, y = al();
    return `<g class="cai" style="animation-duration:${d.toFixed(1)}s;animation-delay:-${(d * y).toFixed(1)}s">${petalaSolta(x, Math.round(y * H), 5 + al() * 4, Math.round(al() * 360), cores[i % 4])}</g>`;
  }).join("");
};
const BRILHO = "M0-12C1-3.5 3.5-1 12 0C3.5 1 1 3.5 0 12C-1 3.5-3.5 1-12 0C-3.5-1-1-3.5 0-12Z";
export const estrela = (x, y, r, cor, halo, i = 0) =>
  `<circle cx="${x}" cy="${y}" r="${r * 2}" fill="${halo}" opacity=".3"/><circle cx="${x}" cy="${y}" r="${r * 1.35}" fill="${halo}" opacity=".45"/>` +
  `<g transform="translate(${x} ${y}) scale(${r / 12})"><path class="pisca" style="animation-delay:${(i * 0.37).toFixed(2)}s" fill="${cor}" d="${BRILHO}"/></g>`;

export const svg = (W, H, corpo, { t, papel, r = 16, borda = true, extra = "", alt = "" } = {}) => {
  const T = TEMAS[t], p = papel === undefined ? T.papel : papel;
  const fundo = p ? `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="${r}" fill="url(#f)"${borda ? ` stroke="${T.borda}"` : ""}/>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img"${alt ? ` aria-label="${alt}"` : ""}>
<style>.gira{animation:gira 60s linear infinite}.abre{animation:abre .9s cubic-bezier(.22,1,.36,1) backwards}.pisca{animation:pisca 2.6s ease-in-out infinite}.cai{animation:cai 18s linear infinite}.sobe{transform-box:fill-box;transform-origin:bottom;animation:sobe .9s cubic-bezier(.22,1,.36,1) backwards}.enche{transform-box:fill-box;transform-origin:left;animation:enche 1.2s cubic-bezier(.22,1,.36,1) backwards}.traca{stroke-dasharray:1;animation:traca 2.4s ease-out backwards}
@keyframes gira{to{transform:rotate(360deg)}}@keyframes abre{from{transform:scale(0) rotate(-30deg);opacity:0}}@keyframes pisca{0%,100%{transform:none}25%{transform:scale(.74) rotate(-12deg)}50%{transform:scale(1.16) rotate(8deg)}}@keyframes cai{0%{transform:translate(0,-30px);opacity:0}12%,80%{opacity:1}100%{transform:translate(46px,${Math.round(H * 0.7)}px);opacity:0}}@keyframes sobe{from{transform:scaleY(0)}}@keyframes enche{from{transform:scaleX(0)}}@keyframes traca{from{stroke-dashoffset:1}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<defs><linearGradient id="p" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#bbabae"/><stop offset="1" stop-color="#f4eef1"/></linearGradient>${p ? `<linearGradient id="f" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient><clipPath id="c"><rect width="${W}" height="${H}" rx="${r}"/></clipPath>` : ""}${extra}</defs>
${fundo}${p ? `<g clip-path="url(#c)">${corpo}</g>` : corpo}
</svg>`;
};
