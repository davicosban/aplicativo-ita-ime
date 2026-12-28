import { W, H } from "./linhas";

// Planta da cidade do Enem: quadras, avenidas, praças, parque e rio. As estações ficam por cima, na página.
export const claro = { rua: "#fdfcf8", quadra: "#e4e4dc", lote: "#d3d3c9", verde: "#c4dfb0", mata: "#8fbd7c", rio: "#a9d5ec", margem: "#7fb6d3", faixa: "#d9d4c0" };
export const escuro = { rua: "#2a333b", quadra: "#192026", lote: "#232c33", verde: "#1d3324", mata: "#2f5138", rio: "#123a52", margem: "#24597a", faixa: "#46525c" };

const DX = 96, DY = 70, I0 = -4, I1 = 28, J0 = -6, J1 = 26;
// a malha gira devagar de um lado ao outro, como bairros abertos em épocas diferentes
const ponto = (i, j) => {
  const u = i * DX - 60, v = j * DY - 60;
  const a = 0.16 * Math.sin(u / 900 + 0.6) - 0.1 * Math.cos(v / 700);
  const x = u - 1100, y = v - 700;
  return [1100 + x * Math.cos(a) - y * Math.sin(a) + 7 * Math.sin(v / 90), 700 + x * Math.sin(a) + y * Math.cos(a) + 6 * Math.sin(u / 110)];
};
const sorte = (i, j, k = 0) => { const s = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const avenida = (n, passo, fase) => ((n % passo) + passo) % passo === fase;
const larga = { i: (i) => avenida(i, 5, 2), j: (j) => avenida(j, 4, 1) };
const n = (v) => v.toFixed(1);
const poli = (ps) => `M${ps.map(([x, y]) => `${n(x)},${n(y)}`).join("L")}Z`;
const traco = (ps) => `M${ps.map(([x, y]) => `${n(x)},${n(y)}`).join("L")}`;

const rio = "M1985,-30C1850,150 1990,330 1905,520S1700,800 1755,980 1690,1250 1735,1430";
const parque = { i: [5, 8], j: [13, 17] };
const noParque = (i, j) => i >= parque.i[0] && i < parque.i[1] && j >= parque.j[0] && j < parque.j[1];

export function desenhar(cor) {
  let quadras = "", lotes = "", pracas = "", arvores = "";
  const arvore = (x, y, r) => { arvores += `<circle cx="${n(x)}" cy="${n(y)}" r="${r}"/>`; };
  for (let i = I0; i < I1; i++) for (let j = J0; j < J1; j++) {
    if (noParque(i, j)) continue;
    const e = larga.i(i) ? 0.13 : 0.06, d = 1 - (larga.i(i + 1) ? 0.13 : 0.06);
    const c = larga.j(j) ? 0.18 : 0.08, b = 1 - (larga.j(j + 1) ? 0.18 : 0.08);
    const cantos = [[e, c], [d, c], [d, b], [e, b]].map(([s, t]) => ponto(i + s, j + t));
    if (cantos.every(([x, y]) => x < -20 || x > W + 20 || y < -20 || y > H + 20)) continue;
    const r = sorte(i, j);
    if (r < 0.045) {
      pracas += poli(cantos);
      for (let k = 0; k < 5; k++) arvore(...ponto(i + e + 0.12 + sorte(i, j, k) * 0.6, j + c + 0.14 + sorte(j, i, k) * 0.5), 6 + (k % 3));
      continue;
    }
    quadras += poli(cantos);
    // divisas dos lotes
    const m = (c + b) / 2;
    lotes += traco([ponto(i + e, j + m), ponto(i + d, j + m)]);
    const partes = 3 + Math.floor(r * 3);
    for (let k = 1; k < partes; k++) lotes += traco([ponto(i + e + ((d - e) * k) / partes, j + c), ponto(i + e + ((d - e) * k) / partes, j + b)]);
  }
  const [pi, pj] = [parque.i, parque.j];
  const P = (s, t) => ponto(pi[0] + s * (pi[1] - pi[0]), pj[0] + t * (pj[1] - pj[0]));
  pracas += poli([P(0.03, 0.03), P(0.97, 0.03), P(0.97, 0.97), P(0.03, 0.97)]);
  for (let k = 0; k < 70; k++) {
    const [s, t] = [0.07 + sorte(k, 3) * 0.86, 0.07 + sorte(5, k) * 0.86];
    if (Math.hypot(s - 0.6, (t - 0.45) * 0.9) > 0.27) arvore(...P(s, t), 6 + (k % 4) * 1.6);
  }
  const lago = Array.from({ length: 22 }, (_, k) => (k / 22) * 2 * Math.PI).map((a) => P(0.6 + 0.19 * Math.cos(a) * (1 + 0.18 * Math.sin(3 * a)), 0.45 + 0.17 * Math.sin(a)));

  // pontes: as avenidas passam por cima do rio, e o canteiro central risca o meio delas
  let avenidas = "", canteiros = "";
  for (let j = J0; j < J1; j++) if (larga.j(j)) avenidas += traco(Array.from({ length: I1 - I0 + 1 }, (_, k) => ponto(I0 + k, j)));
  for (let i = I0; i < I1; i++) if (larga.i(i)) {
    // a avenida que daria no parque para na porta dele
    const trechos = i > parque.i[0] && i < parque.i[1] ? [[J0, parque.j[0]], [parque.j[1], J1]] : [[J0, J1]];
    for (const [a, b] of trechos) canteiros += traco(Array.from({ length: b - a + 1 }, (_, k) => ponto(i, a + k)));
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${cor.rua}"/><path d="${quadras}" fill="${cor.quadra}"/><path d="${lotes}" stroke="${cor.lote}" stroke-width="1.4" fill="none"/><path d="${pracas}" fill="${cor.verde}"/><path d="${poli(lago)}" fill="${cor.rio}" stroke="${cor.margem}" stroke-width="2" stroke-linejoin="round"/><g fill="${cor.mata}">${arvores}</g><g fill="none" stroke-linejoin="round"><path d="${rio}" stroke="${cor.rua}" stroke-width="118"/><path d="${rio}" stroke="${cor.margem}" stroke-width="78"/><path d="${rio}" stroke="${cor.rio}" stroke-width="73"/><path d="${avenidas}" stroke="${cor.rua}" stroke-width="22"/><path d="${avenidas}${canteiros}" stroke="${cor.faixa}" stroke-width="1.8" stroke-dasharray="16 10"/></g></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}

