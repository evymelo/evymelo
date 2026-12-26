// Gera todas as artes em pixel do README. Uso: node .github/scripts/gerar-pixel.mjs
import { writeFileSync, mkdirSync } from "node:fs";
const OUT = new URL("../../assets/pixel/", import.meta.url);
mkdirSync(OUT, { recursive: true });

/* ---------- fonte pixel (linhas de cima p/ baixo; 9 = 7 + 2 descendentes) ---------- */
const F = {}, def = (s) => s.trim().split("\n").forEach((l) => { const k = l[0]; F[k] = l.slice(2).trim().split("/"); });
def(`
a ..../..../.##./...#/.###/#..#/.###
b #.../#.../###./#..#/#..#/#..#/###.
c .../.../.##/#../#../#../.##
d ...#/...#/.###/#..#/#..#/#..#/.###
e ..../..../.##./#..#/####/#.../.###
f .##/#../###/#../#../#../#..
g ..../..../.###/#..#/#..#/#..#/.###/...#/.##.
h #.../#.../###./#..#/#..#/#..#/#..#
i #/./#/#/#/#/#
j .#/../.#/.#/.#/.#/.#/.#/#.
k #.../#.../#..#/#.#./##../#.#./#..#
l #./#./#./#./#./#./.#
m ...../...../##.#./#.#.#/#.#.#/#.#.#/#.#.#
n ..../..../###./#..#/#..#/#..#/#..#
o ..../..../.##./#..#/#..#/#..#/.##.
p ..../..../###./#..#/#..#/#..#/###./#.../#...
q ..../..../.###/#..#/#..#/#..#/.###/...#/...#
r .../.../#.#/##./#../#../#..
s ..../..../.###/#.../.##./...#/###.
t #../#../###/#../#../#../.##
u ..../..../#..#/#..#/#..#/#..#/.###
v ...../...../#...#/#...#/.#.#./.#.#./..#..
w ...../...../#.#.#/#.#.#/#.#.#/#.#.#/.#.#.
x ..../..../#..#/#..#/.##./#..#/#..#
y ..../..../#..#/#..#/#..#/#..#/.###/...#/.##.
z ..../..../####/..#./.#../#.../####
A .###./#...#/#...#/#####/#...#/#...#/#...#
B ####./#...#/#...#/####./#...#/#...#/####.
C .###./#...#/#..../#..../#..../#...#/.###.
D ####./#...#/#...#/#...#/#...#/#...#/####.
E ####/#.../#.../###./#.../#.../####
F ####/#.../#.../###./#.../#.../#...
G .###./#...#/#..../#.###/#...#/#...#/.###.
H #...#/#...#/#...#/#####/#...#/#...#/#...#
I ###/.#./.#./.#./.#./.#./###
J ..##/...#/...#/...#/...#/#..#/.##.
K #...#/#..#./#.#../##.../#.#../#..#./#...#
L #.../#.../#.../#.../#.../#.../####
M #...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#
N #...#/##..#/#.#.#/#..##/#...#/#...#/#...#
O .###./#...#/#...#/#...#/#...#/#...#/.###.
P ####./#...#/#...#/####./#..../#..../#....
Q .###./#...#/#...#/#...#/#.#.#/#..#./.##.#
R ####./#...#/#...#/####./#.#../#..#./#...#
S .####/#..../#..../.###./....#/....#/####.
T #####/..#../..#../..#../..#../..#../..#..
U #...#/#...#/#...#/#...#/#...#/#...#/.###.
V #...#/#...#/#...#/#...#/#...#/.#.#./..#..
W #...#/#...#/#...#/#.#.#/#.#.#/##.##/#...#
X #...#/#...#/.#.#./..#../.#.#./#...#/#...#
Y #...#/#...#/.#.#./..#../..#../..#../..#..
S .####/#..../#..../.###./....#/....#/####.
! #/#/#/#/#/./#
. ././././././#
, ../../../../../../.#/#.
: ././#/././#/.
- .../.../.../###/.../.../...
/ ..#/..#/.#./.#./.#./#../#..
& .##../#..#./#..#./.##../#..##/#..#./.##.#
3 ###./...#/...#/.##./...#/...#/###.
? .##./#..#/...#/..#./.#../..../.#..
+ ...../..#../..#../#####/..#../..#../.....
> #../.#./..#/..#/.#./#../...
♥ ......./.##.##./#######/#######/.#####./..###../...#...
· ./././#/./.`);
const ACC = { á: ["a", "..#./.#.."], ã: ["a", ".#.#/#.#."], â: ["a", ".#../#.#."], à: ["a", ".#../..#."], é: ["e", "..#./.#.."], ê: ["e", ".#../#.#."], í: ["i", ".#/#."], ó: ["o", "..#./.#.."], õ: ["o", ".#.#/#.#."], ô: ["o", ".#../#.#."], ú: ["u", "..#./.#.."] };
for (const [k, [b, a]] of Object.entries(ACC)) { const g = F[b].map((r) => (b === "i" ? r + "." : r)); a.split("/").forEach((r, i) => (g[i] = r)); F[k] = g; }
F["ç"] = [...F.c, "..#", ".#."];
const glyph = (ch) => { if (!F[ch]) throw new Error("glifo ausente: " + ch); return F[ch]; };
const tw = (s, k = 1) => [...s].reduce((w, c) => w + (c === " " ? 4 : glyph(c)[0].length + 1), -1) * k;

/* ---------- canvas ---------- */
class Layer {
  constructor(W, H, cls = "", style = "") { Object.assign(this, { W, H, cls, style, m: new Map() }); }
  px(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= this.W || y >= this.H) return; c ? this.m.set(y * this.W + x, c) : this.m.delete(y * this.W + x); }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c); }
  poly(p, c) {
    const ys = p.map((q) => q[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      const X = [], Y = y + 0.5;
      p.forEach(([x1, y1], i) => { const [x2, y2] = p[(i + 1) % p.length]; if (y1 <= Y !== y2 <= Y) X.push(x1 + ((Y - y1) / (y2 - y1)) * (x2 - x1)); });
      X.sort((a, b) => a - b);
      for (let i = 0; i + 1 < X.length; i += 2) for (let x = Math.round(X[i]); x < Math.round(X[i + 1]); x++) this.px(x, y, c);
    }
  }
  disc(cx, cy, r, c, ry = r) { for (let y = -ry; y <= ry; y++) for (let x = -r; x <= r; x++) if ((x * x) / (r * r + r * 0.6) + (y * y) / (ry * ry + ry * 0.6) <= 1) this.px(cx + x, cy + y, c); }
  text(s, x, y, c, k = 1, max = this.W) {
    if (x + tw(s, k) > max) throw new Error(`texto não cabe: "${s}" (${x + tw(s, k)} > ${max})`);
    for (const ch of s) { if (ch === " ") { x += 4 * k; continue; } const g = glyph(ch); g.forEach((r, j) => [...r].forEach((v, i) => v === "#" && this.rect(x + i * k, y + j * k, k, k, c))); x += (g[0].length + 1) * k; }
    return x;
  }
  ctext(s, cx, y, c, k = 1) { this.text(s, Math.round(cx - tw(s, k) / 2), y, c, k); }
  sprite(s, x, y, pal) { s.trim().split("\n").forEach((r, j) => [...r.trim()].forEach((ch, i) => ch !== "." && this.px(x + i, y + j, pal[ch]))); }
  round(x, y, w, h, c, r = 2) { for (let j = 0; j < h; j++) { const e = Math.min(j, h - 1 - j), k = e < r ? r - e : 0; this.rect(x + k, y + j, w - 2 * k, 1, c); } }
  svg() {
    const by = new Map();
    for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; ) {
      const c = this.m.get(y * this.W + x); if (!c) { x++; continue; }
      let e = x + 1; while (e < this.W && this.m.get(y * this.W + e) === c) e++;
      by.set(c, (by.get(c) || "") + `M${x} ${y}h${e - x}v1h-${e - x}z`); x = e;
    }
    const p = [...by].map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join("");
    return this.cls ? `<g class="${this.cls}"${this.style ? ` style="${this.style}"` : ""}>${p}</g>` : p;
  }
}
const CSS = `.fl{animation:fl 2.4s steps(3) infinite alternate}@keyframes fl{to{transform:translateY(-3px)}}
.bl{animation:bl 2.6s steps(2) infinite alternate}@keyframes bl{to{opacity:.25}}
.pt{animation:pt 9s linear infinite;opacity:0}@keyframes pt{0%{transform:translate(0,-6px);opacity:0}8%{opacity:1}85%{opacity:1}100%{transform:translate(-34px,96px);opacity:0}}
.cl{animation:cl 14s steps(14) infinite alternate}@keyframes cl{to{transform:translateX(14px)}}
.hp{animation:hp .9s steps(2) infinite alternate}@keyframes hp{to{transform:translateY(-1px)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.pt{opacity:1}}`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const save = (name, W, H, layers, title, k = 3) => writeFileSync(new URL(name + ".svg", OUT),
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W * k}" height="${H * k}" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges" role="img"><title>${esc(title)}</title>${layers.some((l) => l.cls) ? `<style>${CSS}</style>` : ""}${layers.map((l) => l.svg()).join("")}</svg>`);

/* ---------- paletas ---------- */
const T = {
  light: { sky: ["#ffe3ec", "#ffd6e3", "#ffc9da", "#ffc2d4"], ink: "#9b3a52", hot: "#d6567a", sub: "#9b3a52", shadow: "#ffffff", card: "#fff7fa", bar: "#ffb6c9", edge: "#d6567a", chip: "#ffdde7", chipE: "#f29bb5", dim: "#a4566c",
    hill: "#f6b3c6", hill2: "#e99ab2", path: "#fff0e6", cloud: "#ffffff", win: "#ffe9a8", wallL: "#ffe3ec", wallR: "#ffd3e0", fl1: "#fff0f5", fl2: "#ffe0ea", trim: "#f29bb5", glass: "#bfe6fb", glass2: "#e8f7ff" },
  dark: { sky: ["#1d1430", "#251838", "#301d42", "#3d244c"], ink: "#ffd9e6", hot: "#ff9dbb", sub: "#ffc2d4", shadow: "#120b1f", card: "#21162d", bar: "#7a3a58", edge: "#ff9dbb", chip: "#3d2342", chipE: "#a85a7c", dim: "#e3a9be",
    hill: "#5c3558", hill2: "#472847", path: "#8d6078", cloud: "#4b3160", win: "#ffd86b", wallL: "#64395f", wallR: "#543053", fl1: "#7d4a6d", fl2: "#6f4062", trim: "#c26a8d", glass: "#241a45", glass2: "#3a2c66" },
};
const HEART = "0110110/1111111/1111111/0111110/0011100/0001000";
const heart = (L, x, y, c, hi) => { HEART.split("/").forEach((r, j) => [...r].forEach((v, i) => v === "1" && L.px(x + i, y + j, c))); if (hi) L.px(x + 1, y + 1, hi); };
const BOW = `
.ooo.....ooo.
opppo...opppo
ophppo.opphpo
opppppopppppo
oppppohoppppo
opppppopppppo
opppo.o.opppo
.ooo.....ooo.`;
const bow = (L, x, y, d = "#b3264a", p = "#f25c7a", h = "#ffc2d6") => L.sprite(BOW, x, y, { o: d, p, h });
const petals = (W, H, n) => Array.from({ length: n }, (_, i) => { const l = new Layer(W, H, "pt", `animation-delay:-${((i * 9) / n).toFixed(1)}s`), x = 24 + Math.floor((i * 97) % (W - 34)), y = (i * 13) % 24; l.rect(x, y, 2, 1, "#ff8fab"); l.px(x + 1, y + 1, "#ffc2d4"); return l; });
const tree = (L, x, base, r) => {
  L.rect(x - 1, base - r - 4, 3, r + 4, "#8a4b4f"); L.rect(x + 1, base - r - 4, 1, r + 4, "#6d383f"); L.px(x - 2, base - 1, "#8a4b4f"); L.px(x + 2, base - 1, "#6d383f");
  const cy = base - r - 6, R = Math.round(r * 0.62);
  for (const [dx, dy, c] of [[-0.55, 0.3, "#e0749a"], [0.55, 0.3, "#e0749a"], [0, -0.35, "#f290ae"], [-0.5, 0.05, "#f290ae"], [0.5, 0.05, "#f290ae"]]) L.disc(Math.round(x + dx * r), Math.round(cy + dy * r), R, c);
  L.disc(Math.round(x - r * 0.3), Math.round(cy - r * 0.4), Math.round(R * 0.6), "#ffb6c9");
  for (let i = 0; i < r; i++) L.px(x - r + ((i * 7) % (2 * r)), cy - 5 + ((i * 5) % 10), i % 2 ? "#ffdbe6" : "#ffc2d4");
};
const house = (L, x, base, w, h, roof, roofD, wall, wallD, door, t, G = null) => {
  const rh = Math.round(w * 0.42);
  L.rect(x, base - h, w, h, wall); L.rect(x + w - 3, base - h, 3, h, wallD);
  for (let j = 0; j < rh; j++) { const i = Math.round((j * (w / 2)) / rh); L.rect(x - 2 + (w / 2 - i), base - h - rh + j, 2 * i + 4, 1, j % 3 === 2 ? roofD : roof); }
  L.rect(x - 2, base - h, w + 4, 1, roofD);
  const d = Math.floor(x + w / 2 - 3); L.round(d, base - 10, 6, 10, door, 1); L.rect(d, base - 2, 6, 2, door); L.px(d + 4, base - 5, "#ffd86b");
  for (const wx of [x + 3, x + w - 8]) { const W = G || L; W.rect(wx, base - h + 4, 5, 5, t.win); L.rect(wx - 1, base - h + 9, 7, 1, roofD); if (G) { G.rect(wx + 2, base - h + 4, 1, 5, roofD); } else L.rect(wx + 2, base - h + 4, 1, 5, roofD); }
  heart(L, d - 0, base - h - Math.round(rh * 0.45), "#fff0f5");
};

/* ---------- 1. banner: vila ---------- */
for (const [name, t] of Object.entries(T)) {
  const W = 280, H = 100, dark = name === "dark", L = new Layer(W, H), st = [new Layer(W, H, "bl"), new Layer(W, H, "bl", "animation-delay:-1.4s")], C = new Layer(W, H, "cl"), G = new Layer(W, H);
  const bands = [0, 22, 44, 62, H]; for (let b = 0; b < 4; b++) L.rect(0, bands[b], W, bands[b + 1] - bands[b], t.sky[b]);
  for (let b = 1; b < 4; b++) for (let x = 0; x < W; x += 2) { L.px(x, bands[b] - 1, t.sky[b]); L.px(x + 1, bands[b], t.sky[b - 1]); }
  if (dark) { L.disc(252, 17, 9, "#fff3c9"); L.disc(256, 14, 8, t.sky[0]); for (let i = 0; i < 34; i++) st[i % 2].px((i * 83) % W, (i * 29) % 56, i % 3 ? "#ffe3ec" : "#ffd86b"); }
  else { L.disc(252, 17, 9, "#fff3c9"); L.disc(252, 17, 7, "#ffe08a"); }
  for (const [x, y] of [[14, 12], [206, 48], [36, 46]]) { C.round(x, y + 4, 26, 5, t.cloud, 2); C.disc(x + 9, y + 4, 4, t.cloud); C.disc(x + 16, y + 3, 5, t.cloud); }
  for (let x = 0; x < W; x++) { const a = Math.round(76 + 3 * Math.sin(x / 27)), b = Math.round(87 + 2 * Math.sin(x / 19 + 2)); L.rect(x, a, 1, H - a, t.hill); L.rect(x, b, 1, H - b, t.hill2); }
  tree(L, 16, 84, 10); tree(L, 108, 82, 8); tree(L, 176, 83, 9); tree(L, 264, 84, 10);
  house(L, 34, 86, 26, 17, "#f25c7a", "#b3264a", "#fff5f8", "#f3d9e2", "#f29bb5", t); house(L, 74, 88, 22, 15, "#b79cf2", "#8b6fce", "#fdf3ff", "#e5d6f2", "#f25c7a", t);
  house(L, 126, 87, 30, 19, "#ff9dbb", "#d6567a", "#fff5f8", "#f3d9e2", "#b3264a", t); house(L, 194, 87, 22, 15, "#f2b36b", "#c98545", "#fff8ec", "#efdfc6", "#f25c7a", t); house(L, 230, 88, 24, 16, "#8ecbf0", "#5a9fcb", "#f8fcff", "#dbe8f1", "#f29bb5", t);
  for (const x of [66, 118, 164, 222]) { L.rect(x, 78, 1, 13, dark ? "#2a1a33" : "#9b3a52"); L.rect(x - 1, 74, 3, 4, dark ? "#ffd86b" : "#fff3c9"); L.rect(x - 1, 73, 3, 1, dark ? "#2a1a33" : "#9b3a52"); }
  for (let x = 0; x < W; x++) { const y = Math.round(92 + 1.6 * Math.sin(x / 15)); L.rect(x, y, 1, 4, (x >> 2) % 3 ? t.path : t.hill); }
  for (let i = 0; i < 22; i++) { const x = (i * 47) % W; L.px(x, 98, i % 2 ? "#ffd86b" : "#ffffff"); }
  const s = "olá, eu sou a Evelyn!", x = Math.round((W - tw(s, 2)) / 2);
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [2, 2], [1, 2], [2, 1]]) G.text(s, x + dx, 14 + dy, t.shadow, 2);
  G.text(s, x, 14, t.hot, 2);
  const sub = "software engineer · ai engineer", sw = tw(sub); G.round((W - sw) / 2 - 6, 37, sw + 12, 13, t.edge); G.round((W - sw) / 2 - 5, 38, sw + 10, 11, t.card); G.ctext(sub, W / 2, 40, t.ink);
  bow(G, 134, 2);
  save(`banner-${name}`, W, H, [L, ...st, C, ...petals(W, H, 9), G], s + " " + sub);
}

/* ---------- 2. mini-quarto isométrico ---------- */
const GIRL = `
...rr...rr.....
..rRRr.rRRr....
...rrRrRrr.....
...hhhrhhhh....
..hhhhhhhhhh...
.hhHHhhhhhhhh..
.hhhhhhhhhhhh..
.hhhssshsshhh..
.hhsssssssshh..
.hhseksssekhh..
.hhskksskkshh..
.hhbsssssssbh..
.hhsssmmssshh..
.hhhssssssshh..
.hh.pppppp.hh..
.h.pppwwppp.h..
..sppppppppps..
..s.pppppp.s...
....pPPPPp.....
...pppppppp....
...pPpPpPpP....
....ss..ss.....
....ss..ss.....
....rr..rr.....`;
const CAT = `
.w.....w......
.ww...ww....w.
.wwwwwww...ww.
.wkwwwkw...w..
.wwwnwww..ww..
..wwwwwwwwww..
..wwwwwwwwww..
..ww.ww.www...`;
for (const [name, t] of Object.entries(T)) {
  const W = 280, H = 172, S = 96, ox = 140, oy = 66, WH = 56, dark = name === "dark";
  const P = (x, y, z = 0) => [ox + x - y, oy + (x + y) / 2 - z], L = new Layer(W, H);
  L.round(0, 0, W, H, t.edge, 3); L.round(1, 1, W - 2, H - 2, t.sky[0], 3);
  for (let y = 6; y < H - 4; y += 12) for (let x = 6 + ((y / 6) % 4) * 3; x < W - 4; x += 12) L.px(x, y, t.sky[3]);
  const box = (x, y, z, w, d, h, top, l, r) => { L.poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], l); L.poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], r); L.poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], top); };
  const onY = (y, x0, x1, z0, z1, c) => L.poly([P(x0, y, z0), P(x1, y, z0), P(x1, y, z1), P(x0, y, z1)], c), onX = (x, y0, y1, z0, z1, c) => L.poly([P(x, y0, z0), P(x, y1, z0), P(x, y1, z1), P(x, y0, z1)], c);
  // paredes + piso
  onX(0, 0, S, 0, WH, t.wallL); onY(0, 0, S, 0, WH, t.wallR);
  for (let i = 6; i < S; i += 12) { onX(0, i, i + 3, 0, WH, dark ? "#6c4067" : "#ffebf1"); onY(0, i, i + 3, 0, WH, dark ? "#5c375b" : "#ffdce6"); }
  onX(0, 0, S, 0, 4, t.trim); onY(0, 0, S, 0, 4, t.trim); onX(0, 0, S, WH - 2, WH, t.trim); onY(0, 0, S, WH - 2, WH, t.trim);
  box(0, 0, -5, S, S, 5, t.fl1, t.trim, t.edge);
  for (let Y = oy; Y < oy + S; Y++) for (let X = ox - S; X < ox + S; X++) { const u = X + 0.5 - ox, v = 2 * (Y + 0.5 - oy), x = (v + u) / 2, y = (v - u) / 2; if (x < 0 || y < 0 || x >= S || y >= S) continue; L.px(X, Y, (Math.floor(x / 12) + Math.floor(y / 12)) % 2 ? t.fl1 : t.fl2); const r = Math.hypot(x - 60, y - 60); if (r < 25) L.px(X, Y, r > 22 ? "#ffffff" : r > 19 ? "#d6567a" : "#ff9dbb"); }
  // janela, bandeirinhas e quadros
  onY(0, 14, 38, 20, 46, "#ffffff"); onY(0, 16, 36, 22, 44, t.glass); onY(0, 16, 36, 22, 29, t.glass2); onY(0, 25, 27, 22, 44, "#ffffff"); onY(0, 16, 36, 32, 34, "#ffffff"); onY(0, 12, 17, 18, 48, "#ff9dbb"); onY(0, 35, 40, 18, 48, "#ff9dbb"); onY(0, 10, 42, 47, 49, "#b3264a");
  if (dark) { const [a, b] = P(21, 0, 40); L.disc(a, b, 2, "#fff3c9"); }
  for (let i = 0; i < 5; i++) { const [a, b] = P(50 + i * 9, 0, 47 - (i % 2)); L.poly([[a, b], [a + 6, b + 3], [a + 3, b + 8]], ["#f25c7a", "#ffd86b", "#b79cf2"][i % 3]); }
  onX(0, 44, 62, 26, 44, "#b3264a"); onX(0, 46, 60, 28, 42, "#fff5f8"); { const [a, b] = P(0, 53, 38); heart(L, a - 3, b - 1, "#f25c7a", "#fff"); }
  onX(0, 70, 84, 28, 42, "#d6567a"); onX(0, 72, 82, 30, 40, "#ffe08a"); { const [a, b] = P(0, 77, 36); L.disc(a, b, 2, "#ffffff"); L.px(a, b, "#f25c7a"); }
  // estante
  box(1, 8, 0, 12, 28, 38, "#e9a9a0", "#b56f6d", "#c98280"); const bk = ["#f25c7a", "#ffd86b", "#b79cf2", "#8ecbf0", "#fff5f8", "#ff9dbb"];
  for (const z of [3, 15, 27]) { onX(13, 10, 34, z, z + 9, "#8a4b4f"); for (let i = 0; i < 7; i++) onX(13, 11 + i * 3, 13.6 + i * 3, z, z + 5 + ((i * 3 + z) % 4), bk[(i + z) % 6]); }
  { const [a, b] = P(7, 22, 38); L.rect(a - 2, b - 3, 5, 4, "#f2b36b"); L.disc(a, b - 6, 3, "#8fc99a"); L.px(a - 1, b - 8, "#ffc2d4"); L.px(a + 2, b - 6, "#ffc2d4"); }
  // cama
  box(1, 46, 0, 32, 46, 6, "#e9a9a0", "#b56f6d", "#c98280"); box(2, 47, 6, 30, 44, 5, "#ffffff", "#f3d9e2", "#fbe9ef"); box(1.5, 60, 6.5, 31.5, 32, 6, "#ff9dbb", "#d6567a", "#f27f9f"); box(1.5, 60, 12, 31.5, 6, 1, "#ffffff", "#f3d9e2", "#fbe9ef"); box(7, 48, 11, 20, 9, 3, "#ffe3ec", "#f29bb5", "#ffc9da");
  for (const [a, b] of [[10, 74], [24, 72], [16, 84], [27, 86]]) { const [X, Y] = P(a, b, 12.5); L.rect(X - 1, Y, 3, 1, "#ffffff"); L.px(X, Y - 1, "#ffffff"); }
  // mesa + computador
  for (const [a, b] of [[50, 2], [84, 2], [50, 18], [84, 18]]) box(a, b, 0, 2, 2, 15, "#c98280", "#b56f6d", "#a25f60");
  box(49, 1, 15, 38, 20, 2, "#f6c4b8", "#d99a92", "#c98280"); box(64, 4, 17, 6, 4, 2, "#ffffff", "#e5d6de", "#f3e6ec"); box(57, 4, 19, 22, 3, 16, "#ffffff", "#ffe3ec", "#f3b9ca"); onY(7, 59, 77, 21, 33, "#33203d");
  for (const [z, a, b, c] of [[30, 61, 67, "#ff9dbb"], [30, 69, 74, "#ffd86b"], [27, 63, 72, "#b79cf2"], [24, 61, 69, "#8ecbf0"]]) onY(7, a, b, z, z + 1.4, c);
  box(60, 11, 17, 15, 5, 1, "#ffd3e0", "#f29bb5", "#f29bb5"); box(80, 12, 17, 4, 4, 5, "#7a4a3f", "#f25c7a", "#d6567a");
  // árvore de cerejeira no vaso
  { const [a, b] = P(86, 52); L.disc(a, b + 1, 8, t.fl2 === "#ffe0ea" ? "#f3bccd" : "#583050", 3); tree(L, a, b - 6, 13); L.rect(a - 5, b - 7, 11, 2, "#b3264a"); L.rect(a - 4, b - 5, 9, 6, "#f25c7a"); L.rect(a + 3, b - 5, 2, 6, "#b3264a"); }
  const g = P(58, 62), A = new Layer(W, H, "hp"); L.disc(g[0], g[1], 7, "#d6567a", 2);
  A.sprite(GIRL, g[0] - 7, g[1] - 23, { r: "#b3264a", R: "#f25c7a", h: "#e8bd74", H: "#f8dc9c", s: "#ffe0cf", e: "#ffffff", k: "#4a2a35", b: "#ff9dbb", m: "#c2416e", p: "#f25c7a", P: "#ffc2d6", w: "#ffffff" });
  const c = P(86, 86); L.sprite(CAT, c[0] - 6, c[1] - 7, { w: "#f2b36b", k: "#4a2a35", n: "#b3264a" });
  const B = new Layer(W, H, "fl"), bw = 33, bx = g[0] - 4, by = g[1] - 42; B.round(bx - 1, by - 1, bw + 2, 16, "#b3264a"); B.round(bx, by, bw, 14, "#ffffff"); B.text("oi!!", bx + 5, by + 3, "#b3264a"); heart(B, bx + 21, by + 4, "#f25c7a"); B.rect(bx + 6, by + 14, 4, 1, "#ffffff"); B.rect(bx + 5, by + 15, 1, 1, "#b3264a"); B.rect(bx + 6, by + 15, 2, 1, "#ffffff"); B.px(bx + 8, by + 15, "#b3264a"); B.rect(bx + 6, by + 16, 2, 1, "#b3264a");
  const cubes = [["LLM", 23, 54, "#f25c7a", "#b3264a"], ["RAG", 23, 122, "#b79cf2", "#8b6fce"], ["MCP", 257, 54, "#f2b36b", "#c98545"], ["♥", 257, 122, "#ff9dbb", "#d6567a"]].map(([s, x, y, a, b], i) => { const l = new Layer(W, H, "fl", `animation-delay:-${i * 0.7}s`); l.round(x - 13, y - 13, 26, 26, b, 2); l.round(x - 12, y - 12, 24, 21, a, 1); l.rect(x - 11, y - 11, 21, 1, "#ffffff"); l.ctext(s, x, y - 5, "#ffffff"); L.disc(x, y + 21, 8, dark ? "#120b1f" : "#f3bccd", 1); return l; });
  save(`quarto-${name}`, W, H, [L, A, B, ...cubes, ...petals(W, H, 7)], "mini-quarto em pixel da Evelyn");
}

/* ---------- 3. cards ---------- */
const win = (L, t, title) => { const { W, H } = L; L.round(0, 0, W, H, t.edge, 3); L.round(1, 1, W - 2, H - 2, t.card, 2); L.rect(2, 2, W - 4, 12, t.bar); L.rect(1, 14, W - 2, 1, t.edge); L.text(title, 7, 4, t.ink); ["#ffd86b", "#b79cf2", "#f25c7a"].forEach((c, i) => L.round(W - 28 + i * 8, 5, 6, 6, c, 1)); };
const lines = (file, title, rows, alt) => { for (const [n, t] of Object.entries(T)) { const L = new Layer(280, 20 + rows.length * 14 + 2, ""); win(L, t, title); rows.forEach(([k, v], i) => { const y = 21 + i * 14; heart(L, 8, y + 1, t.hot, "#ffffff"); L.text(k, 20, y, t.hot); L.text(v, 74, y, t.ink, 1, 274); }); save(`${file}-${n}`, L.W, L.H, [L], alt); } };
lines("sobre", "sobre-mim.txt", [["quem", "Evelyn, software & ai engineer"], ["onde", "Brasil"], ["foco", "LLMs, RAG, MCP e design systems"], ["amo", "interfaces bonitas e performance"], ["também", "arquitetura de projetos"], ["fato", "todo código merece um lacinho"]], "sobre mim");
lines("agora", "agora-mesmo.log", [["criando", "experiências com LLMs, RAG e MCP"], ["cuidando", "da vila da Evelyn, meu portfólio"], ["sempre", "aprendendo algo novo"]], "agora mesmo");
{ const cats = [["front-end", ["Next.js", "React", "TypeScript", "Tailwind", "Figma"]], ["back-end", ["Node.js", "Java", "PHP", "AWS", "Docker"]], ["ia", ["LLMs", "RAG", "MCP"]]], dots = ["#f25c7a", "#b79cf2", "#f2b36b"];
  for (const [n, t] of Object.entries(T)) { const L = new Layer(280, 74); win(L, t, "caixinha-de-ferramentas"); cats.forEach(([c, it], i) => { const y = 19 + i * 18; heart(L, 7, y + 4, dots[i], "#ffffff"); L.text(c, 17, y + 3, t.ink); let x = 64; for (const s of it) { const w = tw(s) + 9; if (x + w > 276) throw new Error("chip " + s); L.round(x, y, w, 14, t.chipE, 1); L.round(x + 1, y + 1, w - 2, 11, t.chip, 1); L.text(s, x + 5, y + 3, t.ink); x += w + 3; } }); save(`ferramentas-${n}`, 280, 74, [L], "ferramentas"); } }

/* ---------- 4. projetos ---------- */
const ring = (L, cx, cy, r, c) => { for (let a = 0; a < 360; a += 3) L.px(Math.round(cx + r * Math.cos((a * Math.PI) / 180)), Math.round(cy + r * Math.sin((a * Math.PI) / 180)), c); };
const line = (L, x1, y1, x2, y2, c) => { const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)); for (let i = 0; i <= n; i++) { const x = Math.round(x1 + ((x2 - x1) * i) / n), y = Math.round(y1 + ((y2 - y1) * i) / n); L.rect(x, y, 2, 1, c); } };
const proj = {
  vila: ["Vila da Evelyn", ["meu portfólio em", "forma de vila 3D"], "Next.js · TypeScript", (L, t) => { L.rect(4, 48, 102, 8, t.hill); tree(L, 18, 53, 8); tree(L, 93, 53, 8); house(L, 42, 53, 26, 16, "#f25c7a", "#b3264a", "#fff5f8", "#f3d9e2", "#f29bb5", t); }],
  bikcraft: ["Bikcraft", ["site de bicicletas", "elétricas"], "HTML · CSS · JS", (L, t) => { L.rect(4, 50, 102, 6, t.hill); for (const x of [38, 72]) { ring(L, x, 41, 9, t.ink); ring(L, x, 41, 8, t.ink); L.rect(x - 1, 40, 2, 2, "#ffd86b"); } const c = "#f25c7a"; line(L, 38, 41, 47, 28, c); line(L, 47, 28, 65, 28, c); line(L, 65, 28, 54, 41, c); line(L, 54, 41, 38, 41, c); line(L, 54, 41, 46, 25, c); line(L, 72, 41, 64, 23, c); L.rect(42, 23, 9, 2, t.ink); L.rect(62, 21, 7, 2, t.ink); L.round(52, 31, 8, 5, "#ffd86b", 1); }],
  lune: ["Lune", ["projeto de", "interface"], "UI design · Figma", (L, t) => { L.rect(4, 17, 102, 39, "#2b1d45"); L.disc(55, 36, 13, "#fff3c9"); L.disc(61, 32, 11, "#2b1d45"); for (let i = 0; i < 16; i++) L.px(8 + ((i * 37) % 95), 20 + ((i * 11) % 33), i % 3 ? "#ffc2d6" : "#ffd86b"); bow(L, 60, 34); }],
};
for (const [id, [title, desc, tag, art]] of Object.entries(proj)) for (const [n, t] of Object.entries(T)) {
  const L = new Layer(110, 106); win(L, t, ""); L.text(title, 6, 4, t.ink, 1, 80); L.rect(4, 17, 102, 39, t.sky[1]); art(L, t); desc.forEach((d, i) => L.text(d, 7, 61 + i * 11, t.ink, 1, 106)); L.rect(1, 87, 108, 1, t.chipE); L.text(tag, 7, 92, t.hot, 1, 107); save(`projeto-${id}-${n}`, 110, 106, [L], title);
}

/* ---------- 5. títulos, botões, rodapé (servem nos dois modos) ---------- */
for (const [f, s] of Object.entries({ sobre: "sobre mim", ferramentas: "minha caixinha de ferramentas", projetos: "projetos em destaque", agora: "agora mesmo", cantinho: "meu cantinho no github", conversar: "vamos conversar?" })) {
  const w = tw(s) + 44, L = new Layer(w, 17); L.round(0, 1, w, 15, "#b3264a", 2); L.round(1, 2, w - 2, 12, "#ffc2d4", 2); L.rect(3, 3, w - 6, 1, "#fff0f5"); bow(L, 4, 4); L.text(s, 22, 5, "#8a2f47"); heart(L, w - 13, 6, "#f25c7a", "#ffffff"); save("titulo-" + f, w, 17, [L], s, 2);
}
for (const [f, s, a, b] of [["portfolio", "visitar a vila", "#f25c7a", "#b3264a"], ["linkedin", "linkedin", "#a184e6", "#7557bb"], ["email", "mandar cartinha", "#d6567a", "#9b3a52"]]) { const w = tw(s) + 28, L = new Layer(w, 20); L.round(0, 0, w, 20, b, 2); L.round(1, 1, w - 2, 15, a, 2); L.rect(3, 2, w - 6, 1, "#ffc2d4"); heart(L, 7, 6, "#ffffff"); L.text(s, 19, 5, "#ffffff"); save("botao-" + f, w, 20, [L], s, 2); }
for (const [n, t] of Object.entries(T)) { const W = 280, H = 44, L = new Layer(W, H); for (let x = 0; x < W; x++) { const y = Math.round(25 + 2 * Math.sin(x / 22)); L.rect(x, y, 1, H - y, t.hill); L.rect(x, y + 9, 1, H, t.hill2); } for (const x of [14, 40, 238, 264]) tree(L, x, 33, 8 + (x % 3)); for (let x = 58; x < 224; x += 12) { L.rect(x, 24, 3, 10, "#fff5f8"); L.px(x + 1, 23, "#fff5f8"); } L.rect(56, 27, 168, 2, "#fff5f8"); const s = "obrigada pela visita, volte sempre!"; L.ctext(s, 140, 9, t.hot); bow(L, 133, 24); save(`rodape-${n}`, W, H, [L, ...petals(W, H, 5)], s); }
console.log("ok");
