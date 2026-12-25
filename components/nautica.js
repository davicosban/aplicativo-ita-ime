import { contours } from "d3-contour";
import { cartas } from "@/data/cartas";

// Carta náutica: terra a oeste, mar a leste, um ilhéu sob cada farol.
const W = 2200, H = 1400, PASSO = 10;
const COLS = W / PASSO + 1, LINS = H / PASSO + 1;
const { materias } = cartas.militares;

export const claro = { fundo: "#f7fbfd", raso: ["#e3f1f8", "#c3e2f0", "#c9d9a6"], terra: "#f0dfae", linha: "#1b3140", isobata: "#4f87a3", sonda: "#4b6472", rosa: "#8f1a63" };
export const escuro = { fundo: "#08131c", raso: ["#0c1f2d", "#113046", "#233623"], terra: "#2c281a", linha: "#8b9a8f", isobata: "#2f5c78", sonda: "#6d8798", rosa: "#c0639b" };

const costa = (y) => 930 + 62 * Math.sin(y / 128 + 1) + 34 * Math.sin(y / 49) + 14 * Math.sin(y / 19);

function fundura(x, y) {
  let d = (x - costa(y)) / 900 + 0.05 * Math.sin(x / 71 + y / 113) + 0.045 * Math.sin(x / 43 - y / 57) + 0.012 * Math.sin(x / 17 + y / 23);
  for (const m of materias) {
    const r = Math.hypot(x - m.x + 9 * Math.sin(y / 15), (y - m.y) * 1.25 + 8 * Math.sin(x / 13));
    const aqui = (m.x - costa(m.y)) / 900;
    d -= (aqui + 0.16) * Math.exp(-((r / 62) ** 2));
  }
  return d;
}

const caminho = (c) => c.coordinates.flatMap((p) => p.map((anel) =>
  "M" + anel.map(([x, y]) => `${((x - 0.5) * PASSO).toFixed(1)},${((y - 0.5) * PASSO).toFixed(1)}`).join("L") + "Z")).join("");

function rosaDosVentos(cx, cy, r, cor) {
  const p = (ang, raio) => `${(cx + raio * Math.sin((ang * Math.PI) / 180)).toFixed(1)},${(cy - raio * Math.cos((ang * Math.PI) / 180)).toFixed(1)}`;
  let marcas = "";
  for (let a = 0; a < 360; a += 5) marcas += `M${p(a, r)}L${p(a, r - (a % 30 ? (a % 10 ? 5 : 9) : 16))}`;
  let pontas = "";
  for (let a = 0; a < 360; a += 90) pontas += `M${p(a, r - 20)}L${p(a + 45, r * 0.16)}L${cx},${cy}Z`;
  return `<g stroke="${cor}" fill="none"><circle cx="${cx}" cy="${cy}" r="${r}"/><circle cx="${cx}" cy="${cy}" r="${r - 24}"/><path d="${marcas}"/><path fill="${cor}" d="${pontas}"/></g>`;
}

export function desenhar(cor) {
  const grade = [];
  for (let j = 0; j < LINS; j++) for (let i = 0; i < COLS; i++) grade.push(-fundura(i * PASSO, j * PASSO));
  const cortes = [-0.85, -0.65, -0.48, -0.34, -0.17, -0.05, 0, 0.18, 0.36, 0.54, 0.72];
  const pinta = { "-0.34": cor.raso[0], "-0.17": cor.raso[1], "-0.05": cor.raso[2], 0: cor.terra };
  const faixas = contours().size([COLS, LINS]).thresholds(cortes)(grade).map((c) => {
    const terra = c.value >= 0;
    const traco = c.value === 0 ? `stroke="${cor.linha}" stroke-width="2.2"` : terra ? `stroke="${cor.linha}" stroke-opacity=".22"` : `stroke="${cor.isobata}" stroke-opacity=".6"`;
    return `<path d="${caminho(c)}" fill="${pinta[c.value] ?? "none"}" ${traco}/>`;
  }).join("");

  // sondagens: a profundidade anotada no mar, longe dos nomes das matérias
  let sondas = "";
  for (let j = 0; j < H / 62; j++) for (let i = 0; i < W / 74; i++) {
    const x = i * 74 + 24 * Math.sin(i * 7.3 + j * 3.1), y = j * 62 + 30 + 18 * Math.sin(i * 2.7 + j * 5.9);
    const d = fundura(x, y);
    if (d < 0.08 || materias.some((m) => x > m.x - 50 && x < m.x + 270 && Math.abs(y - m.y) < 48) || Math.hypot(x - 1120, y - 1010) < 120) continue;
    sondas += `<text x="${x.toFixed(0)}" y="${y.toFixed(0)}">${Math.round(d * 64)}</text>`;
  }
  let linhas = "";
  for (let x = 100; x < W; x += 200) linhas += `M${x},0V${H}`;
  for (let y = 50; y < H; y += 200) linhas += `M0,${y}H${W}`;
  const rota = [materias[2], materias[0], materias[1], materias[3], materias[4], materias[5], materias[6]].map((m, i) => `${i ? "L" : "M"}${m.x},${m.y}`).join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${cor.fundo}"/>${faixas}<path d="${linhas}" stroke="${cor.linha}" stroke-opacity=".22" fill="none"/>${rosaDosVentos(1120, 1010, 96, cor.rosa)}<g fill="${cor.sonda}" font-family="Georgia,serif" font-style="italic" font-size="16" text-anchor="middle">${sondas}</g><path d="${rota}" fill="none" stroke="${cor.rosa}" stroke-width="2.2" stroke-dasharray="16 7 3 7"/></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
