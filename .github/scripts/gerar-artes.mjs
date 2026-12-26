// Gera as artes do README em assets/sakura, em versão clara e escura.
// Uso: node .github/scripts/gerar-artes.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { COR, TEMAS, caindo, estrela, flor, largura, mista, olho, petalaSolta, svg, txt } from "./base.mjs";
const OUT = new URL("../../assets/sakura/", import.meta.url);
mkdirSync(OUT, { recursive: true });
const grava = (nome, fn) => { for (const t of ["light", "dark"]) writeFileSync(new URL(`${nome}-${t}.svg`, OUT), fn(t, TEMAS[t])); };

grava("banner", (t, T) => svg(1000, 330,
  `<circle cx="800" cy="150" r="330" fill="url(#luz)"/>` +
  flor(800, 172, 150, { gira: true, abre: true }) + flor(948, 58, 42, { gira: true, abre: true }) + flor(622, 280, 28, { gira: true, abre: true }) +
  caindo(1000, 330, 16) +
  olho(56, 62, "Olá, eu sou a", T.suave, 13) +
  txt(52, 155, "Evelyn", 104, T.texto, "serif") + mista(50, 240, 104, [["Melo", "ital", T.texto], [".", "ital", COR.malva]]) +
  txt(56, 284, "Software / AI Engineer · Garanhuns, Pernambuco", 18, T.texto, "sansb"), { t, r: 20, extra: `<radialGradient id="luz"><stop stop-color="${T.brilho}" stop-opacity="${t === "light" ? 0.75 : 0.16}"/><stop offset="1" stop-color="${T.brilho}" stop-opacity="0"/></radialGradient>` }));

const PONTOS = [
  [78, 212, "Onde estou", "Garanhuns, PE", 0], [158, 146, "Formação", "ADS · IFPE", 1], [240, 218, "Foco", "Software & IA", 0],
  [324, 146, "Desde 2025", "Show Tecnologia", 1], [394, 212, "O que me encanta", "LLMs & agentes", 0],
];
grava("sobre", (t, T) => svg(480, 290,
  olho(26, 36, "Sobre mim", T.suave, 11) +
  mista(26, 66, 23, [["Interfaces simples, bonitas e ", "serif", T.texto], ["funcionais", "ital", T.destaque], [".", "serif", T.texto]]) +
  [[0, 1], [1, 2], [2, 3], [3, 4]].map(([a, b], i) => `<path class="traca" style="animation-delay:${i * 0.35}s" pathLength="1" d="M${PONTOS[a][0]} ${PONTOS[a][1]}L${PONTOS[b][0]} ${PONTOS[b][1]}" stroke="${T.linha}" stroke-width="1.4" stroke-linecap="round"/>`).join("") +
  `<path d="M240 218L394 212" stroke="${T.linha}" stroke-dasharray="2 6" opacity=".6"/>` +
  PONTOS.map(([x, y, r, v, cima], i) => estrela(x, y, 11, T.destaque, T.brilho, i) +
    olho(x, cima ? y - 44 : y + 36, r, T.suave, 9, { a: "m", esp: 1.1 }) + txt(x, cima ? y - 24 : y + 56, v, 16.5, T.texto, "serif", { a: "m" })).join(""),
  { t, papel: T.papel2 }));

const AREAS = [
  ["Back-end", "e8e4e7", "Node.js, PHP, Java, Python"], ["Front-end", "d3c7cb", "React, Next.js, TypeScript, Tailwind"],
  ["Design", "bbabae", "Figma, UI / UX"], ["IA", "9a8a89", "LLMs, RAG, MCP, agentes"], ["Detalhes", "5c534a", "o que me move"],
];
grava("paleta", (t, T) => svg(480, 290, AREAS.map(([n, h, d], i) => {
  const y = i * 59, c = i === 4 ? "#f4eef1" : i === 3 ? "#1f1a17" : COR.tinta;
  return `<rect x=".5" y="${y + 0.5}" width="479" height="53" rx="12" fill="#${h}" stroke="${t === "light" ? "#cdc0c5" : "#5f554d"}"/>` +
    txt(20, y + 34, n.toUpperCase(), 19, c, "serifb") + `<path d="M172 ${y + 13}V${y + 41}" stroke="${c}" opacity=".25"/>` +
    txt(188, y + 23, h.toUpperCase(), 10, c, "sansb", { esp: 1.2, op: 0.85 }) + txt(188, y + 41, d, 14.5, c, "sansb");
}).join(""), { t, papel: null }).replace('fill="url(#f)"', 'fill="none"'));

const NUMEROS = [["5M+", "registros por relatório,", "com memória estável"], ["98,6%", "menos latência em", "consultas SQL críticas"], ["~80%", "menos tempo para resolver", "incidentes críticos"], ["+75%", "nos indicadores da", "plataforma de atendimento"]];
grava("numeros", (t, T) => svg(1000, 128, NUMEROS.map(([n, a, b], i) => {
  const x = 34 + i * 244;
  return (i ? `<path d="M${x - 20} 26V102" stroke="${T.texto}" opacity=".15"/>` : "") + txt(x, 58, n, 40, T.texto, "serif") + txt(x, 83, a, 15, T.suave, "sansb") + txt(x, 102, b, 15, T.suave, "sansb");
}).join(""), { t, papel: T.papel2 }));

const PROJ = [
  ["portfolio", "01", "Portfólio", ["Next.js", "TypeScript"], "Meu site pessoal"],
  ["bikcraft", "02", "Bikcraft", ["HTML / CSS", "JavaScript"], "Bicicletas elétricas"],
  ["lune", "03", "Lune", ["UI Design", "Figma"], "Projeto de interface"],
];
PROJ.forEach(([id, num, nome, tags, desc], i) => grava(`projeto-${id}`, (t, T) => {
  let x = 24;
  const et = tags.map((g) => { const w = largura(g, 13.5, "sansb") + 22, s = `<rect x="${x}" y="88" width="${w.toFixed(1)}" height="26" rx="13" fill="${T.texto}" opacity=".1"/>` + txt(x + 11, 105.5, g, 13.5, T.texto, "sansb"); x += w + 7; return s; }).join("");
  return svg(320, 190, flor(280, 34, 46) .replace("<g ", '<g opacity=".55" ') + txt(24, 34, num, 15, T.suave, "ital") + txt(24, 68, nome, 29, T.texto, "serifb") + `<path d="M24 79.5H296" stroke="${T.texto}" opacity=".15"/>` + et +
    txt(24, 143, desc, 15.5, T.suave, "sansb") + txt(24, 167, "Ver projeto", 15.5, T.texto, "sansb") + `<path d="M${30 + largura("Ver projeto", 15.5, "sansb")} 162h14m-5-5l5 5l-5 5" stroke="${T.texto}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, { t, papel: T.papel2 });
}));

const titulo = (nome, sobre, partes) => grava(nome, (t, T) => {
  const claro = t === "light", c1 = claro ? COR.tinta : "#efe9ec", c2 = claro ? "#857572" : COR.malva;
  return svg(1000, 84, olho(4, 24, sobre, claro ? "#6a5f58" : "#c4b6b9", 13) + mista(2, 66, 40, partes.map(([s, i]) => [s, i ? "ital" : "serif", i ? c2 : c1])), { t, papel: null }).replace(/<rect x="\.5"[^>]*url\(#f\)[^>]*>/, "");
});
titulo("titulo-projetos", "Projetos", [["Coisas que ", 0], ["floresceram", 1], [" por aqui.", 0]]);
titulo("titulo-github", "GitHub", [["Um ", 0], ["jardim", 1], [" cultivado em commits.", 0]]);

const botao = (id, texto, cheio) => grava(`botao-${id}`, (t, T) => {
  const w = Math.ceil(largura(texto, 15, "sansb") + 48), claro = t === "light";
  return svg(w, 42, `<rect x="1" y="1" width="${w - 2}" height="40" rx="20" fill="${cheio ? T.cheio : "none"}" stroke="${cheio ? T.cheio : claro ? "#a89799" : "#857572"}" stroke-width="1.5"/>` + txt(w / 2, 26.2, texto, 15, cheio ? T.noCheio : claro ? COR.tinta : "#efe9ec", "sansb", { a: "m" }), { t, papel: null });
});
botao("portfolio", "Ver portfólio", true); botao("linkedin", "LinkedIn"); botao("email", "E-mail");

grava("rodape", (t) => svg(1000, 170,
  flor(890, 120, 100, { gira: true }).replace("<g ", '<g opacity=".35" ') + caindo(1000, 170, 9, 31) +
  olho(46, 48, "Contato", COR.malva, 13) + mista(44, 98, 44, [["Vamos criar algo ", "serif", "#f4eef1"], ["bonito", "ital", COR.malva], [" juntos?", "serif", "#f4eef1"]]) +
  txt(46, 136, "Feito com carinho por Evelyn Melo", 16, COR.lilas, "sans"), { t, papel: [COR.sombra, "#3b342e"], r: 20 }));
console.log("artes prontas");
