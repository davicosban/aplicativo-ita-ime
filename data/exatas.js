// Contas das simulações de Matemática, Física e Química. Aqui não há desenho.
const rad = (a) => (a * Math.PI) / 180, graus = (a) => (a * 180) / Math.PI;

// ——— Matemática ———
// i em % ao mês, n em meses
export function juros({ c, i, n }) {
  const t = i / 100;
  return { simples: c * (1 + t * n), compostos: c * (1 + t) ** n, dobra: t > 0 ? Math.log(2) / Math.log(1 + t) : null };
}

// ângulo no intervalo (−180, 180]
export const volta = (a) => { const x = (((a + 180) % 360) + 360) % 360 - 180; return x === -180 ? 180 : x; };
// números complexos na forma { r, a }, com o ângulo em graus
export const cartesiano = ({ r, a }) => [r * Math.cos(rad(a)), r * Math.sin(rad(a))];
export const vezes = (z, w) => ({ r: z.r * w.r, a: volta(z.a + w.a) });
export const potencias = (z, n) => Array.from({ length: n }, (_, k) => ({ r: z.r ** (k + 1), a: volta(z.a * (k + 1)) }));
export const raizes = (z, n) => Array.from({ length: n }, (_, k) => ({ r: z.r ** (1 / n), a: volta((z.a + 360 * k) / n) }));

// triângulo de ângulos A e B, com lado AB = 1 na horizontal e y para cima
export function triangulo(A, B) {
  const Cg = 180 - A - B, a = Math.sin(rad(A)) / Math.sin(rad(Cg)), b = Math.sin(rad(B)) / Math.sin(rad(Cg)), c = 1;
  const v = { A: [0, 0], B: [1, 0], C: [b * Math.cos(rad(A)), b * Math.sin(rad(A))] };
  const media = (pa, pb, pc) => [0, 1].map((k) => (pa * v.A[k] + pb * v.B[k] + pc * v.C[k]) / (pa + pb + pc));
  const R = c / (2 * Math.sin(rad(Cg))), O = [0.5, R * Math.cos(rad(Cg))], G = media(1, 1, 1);
  const H = [0, 1].map((k) => 3 * G[k] - 2 * O[k]); // reta de Euler
  const area = v.C[1] / 2, r = (2 * area) / (a + b + c);
  return { v, a, b, c, Cg, R, r, G, O, H, I: media(a, b, c) };
}
export const pe = (p, a, b) => { // pé da perpendicular de p à reta ab
  const d = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2);
  return [a[0] + t * d[0], a[1] + t * d[1]];
};

// ——— Física ———
// choque em linha reta, com coeficiente de restituição e; o corpo 1 vem atrás, à esquerda
export function choque({ m1, v1, m2, v2, e }) {
  const bate = v1 > v2 + 1e-9, M = m1 + m2, Q = m1 * v1 + m2 * v2;
  const d1 = bate ? (Q - m2 * e * (v1 - v2)) / M : v1, d2 = bate ? (Q + m1 * e * (v1 - v2)) / M : v2;
  const Ec = (a, b) => (m1 * a * a + m2 * b * b) / 2;
  return { bate, Q, d1, d2, antes: Ec(v1, v2), depois: Ec(d1, d2) };
}

export function snell({ n1, n2, i }) {
  const s = (n1 * Math.sin(rad(i))) / n2;
  return { total: s > 1 + 1e-9, r: s > 1 ? null : graus(Math.asin(s)), limite: n1 > n2 ? graus(Math.asin(n2 / n1)) : null };
}

// massa presa à mola, solta do repouso em x = A
export function mola({ m, k, A }) {
  const w = Math.sqrt(k / m), E = (k * A * A) / 2;
  return { w, T: (2 * Math.PI) / w, vmax: w * A, E, em: (t) => { const x = A * Math.cos(w * t), Ep = (k * x * x) / 2; return { x, v: -w * A * Math.sin(w * t), Ep, Ec: E - Ep }; } };
}

// duas cargas (em μC) no eixo x, separadas por d (em m). A primeira está em x = 0.
export function cargas({ q1, q2, d }) {
  const F = (9e9 * Math.abs(q1 * q2) * 1e-12) / (d * d);
  let nulo = null;
  if (q1 && q2 && Math.abs(q1 + q2) > 0.005) {
    const k = Math.sqrt(Math.abs(q2 / q1));
    nulo = q1 * q2 > 0 ? d / (1 + k) : d / (1 - k);
  }
  return { F, nulo };
}
// linhas de campo no plano do desenho: cargas em (−s, 0) e (s, 0); borda: metade da largura e da altura
export function linhasDeCampo(q1, q2, s, borda) {
  const cs = [[-s, q1], [s, q2]], campo = (x, y) => cs.reduce(([ex, ey], [cx, q]) => { const r = Math.hypot(x - cx, y) ** 3 || 1; return [ex + (q * (x - cx)) / r, ey + (q * y) / r]; }, [0, 0]);
  const maior = Math.abs(q1) >= Math.abs(q2) ? 0 : 1, linhas = [];
  cs.forEach(([cx, q], k) => {
    // com sinais opostos, as linhas da carga menor já chegam da maior
    if (!q || (q1 * q2 < 0 && k !== maior)) return;
    const n = Math.max(4, Math.round(Math.abs(q) * 4)), sentido = Math.sign(q);
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) * 2 * Math.PI) / n;
      let [x, y] = [cx + 34 * Math.cos(a), 34 * Math.sin(a)];
      const l = [[x, y]];
      for (let p = 0; p < 500; p++) {
        const perto = Math.min(...cs.map(([c]) => Math.hypot(x - c, y))), h = Math.max(4, Math.min(60, perto * 0.08));
        const un = (px, py) => { const [ex, ey] = campo(px, py), m = Math.hypot(ex, ey) || 1; return [(sentido * ex) / m, (sentido * ey) / m]; };
        const [ux, uy] = un(x, y), [mx, my] = un(x + (ux * h) / 2, y + (uy * h) / 2);
        x += mx * h; y += my * h;
        l.push([x, y]);
        if (cs.some(([c, o], j) => j !== k && o && Math.hypot(x - c, y) < 34) || Math.abs(x) > borda[0] * 4 || Math.abs(y) > borda[1] * 4) break;
      }
      linhas.push(sentido > 0 ? l : l.reverse());
    }
  });
  return linhas;
}

// ——— Química ———
// potenciais padrão de redução a 25 °C, em volts
export const metais = [
  ["mg", "Magnésio", "Mg", 2, -2.37], ["al", "Alumínio", "Al", 3, -1.66], ["zn", "Zinco", "Zn", 2, -0.76], ["fe", "Ferro", "Fe", 2, -0.44],
  ["ni", "Níquel", "Ni", 2, -0.25], ["pb", "Chumbo", "Pb", 2, -0.13], ["cu", "Cobre", "Cu", 2, 0.34], ["ag", "Prata", "Ag", 1, 0.8],
].map(([id, nome, s, z, E]) => ({ id, nome, s, z, E, ion: `${s}^{${z > 1 ? z : ""}+}` }));
const mdc = (a, b) => (b ? mdc(b, a % b) : a);
// cada lado: { metal, c }, com c em mol/L. O de menor potencial é o ânodo.
export function pilha(esq, dir) {
  const E = [esq, dir].map((l) => l.metal.E + (0.0592 / l.metal.z) * Math.log10(l.c)), ddp = Math.abs(E[0] - E[1]);
  if (ddp < 0.0005) return { E, ddp: 0 };
  const anodo = E[0] < E[1] ? 0 : 1, a = [esq, dir][anodo].metal, k = [esq, dir][1 - anodo].metal;
  const n = (a.z * k.z) / mdc(a.z, k.z), ca = n / a.z, ck = n / k.z, q = (x) => (x > 1 ? `${x} ` : "");
  return {
    E, ddp, anodo, a, k, n, padrao: k.E - a.E,
    oxida: `${a.s} → ${a.ion} + ${q(a.z)}e^{−}`, reduz: `${k.ion} + ${q(k.z)}e^{−} → ${k.s}`,
    global: a.id === k.id ? null : `${q(ca)}${a.s} + ${q(ck)}${k.ion} → ${q(ca)}${a.ion} + ${q(ck)}${k.s}`,
  };
}

export const isotopos = [
  ["c14", "Carbono-14", 5730, "anos", "^{14}C → ^{14}N + β^{−}", "Data restos de seres vivos"],
  ["i131", "Iodo-131", 8, "dias", "^{131}I → ^{131}Xe + β^{−}", "Trata doenças da tireoide"],
  ["cs137", "Césio-137", 30, "anos", "^{137}Cs → ^{137}Ba + β^{−}", "Causou o acidente de Goiânia, em 1987"],
  ["co60", "Cobalto-60", 5.27, "anos", "^{60}Co → ^{60}Ni + β^{−}", "Usado em radioterapia"],
  ["tc99", "Tecnécio-99m", 6, "horas", "^{99m}Tc → ^{99}Tc + γ", "Usado em exames de imagem"],
  ["u238", "Urânio-238", 4.5, "bilhões de anos", "^{238}U → ^{234}Th + α", "Data rochas muito antigas"],
].map(([id, nome, meia, unidade, decai, uso]) => ({ id, nome, meia, unidade, decai, uso }));

const series = ["", "Lyman", "Balmer", "Paschen", "Brackett", "Pfund"];
const cores = { 3: ["vermelha", "#e0261c"], 4: ["azul-esverdeada", "#0aa0c4"], 5: ["azul-violeta", "#4a45e6"], 6: ["violeta", "#8a35dc"] };
export const nivel = (n) => -13.6 / n ** 2;
export function salto(de, para) {
  if (de === para) return null;
  const E = Math.abs(nivel(de) - nivel(para)), nm = 1240 / E, baixo = Math.min(de, para), cor = baixo === 2 ? cores[Math.max(de, para)] : null;
  return { E, nm, emite: de > para, serie: series[baixo], cor, faixa: cor ? `luz ${cor[0]}` : nm < 400 ? "ultravioleta" : "infravermelho" };
}
