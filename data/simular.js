// Contas das simulações de Física. g = 10 m/s², como nos treinos.
import { igual, numero } from "./graficos";

export const g = 10;
const rad = (a) => (a * Math.PI) / 180;

export function lancar({ v, a, h }) {
  const vx = v * Math.cos(rad(a)), vy = v * Math.sin(rad(a));
  const tempo = (vy + Math.sqrt(vy * vy + 2 * g * h)) / g;
  return { vx, vy, tempo, alcance: vx * tempo, altura: h + (vy * vy) / (2 * g), subida: vy / g, em: (t) => [vx * t, h + vy * t - (g * t * t) / 2] };
}

// régua do quadro: [largura em metros, distância entre os números], a menor em que a trajetória inteira cabe
export const reguas = [[10, 2], [20, 5], [40, 10], [60, 10], [80, 20], [100, 20], [120, 20], [140, 20]];
export const reguaDe = (alcance, altura) => reguas.find(([e]) => alcance <= e * 0.97 && altura <= e * 0.56) ?? reguas.at(-1);

// convenção de Gauss: p > 0 na frente; f > 0 em lente convergente e espelho côncavo
export const aparelhos = [
  { id: "convergente", nome: "Lente convergente", sinal: 1, lente: true },
  { id: "divergente", nome: "Lente divergente", sinal: -1, lente: true },
  { id: "concavo", nome: "Espelho côncavo", sinal: 1, lente: false },
  { id: "convexo", nome: "Espelho convexo", sinal: -1, lente: false },
];

export function formar({ p, f }) {
  if (p === f) return { infinito: true, texto: "Não se forma: os raios saem paralelos" };
  const q = (p * f) / (p - f), A = -q / p;
  const tamanho = Math.abs(Math.abs(A) - 1) < 1e-9 ? "do mesmo tamanho" : Math.abs(A) > 1 ? "maior" : "menor";
  return { q, A, texto: `${q > 0 ? "Real, invertida" : "Virtual, direita"} e ${tamanho}` };
}

export { igual, numero };

export function circuito({ U, R1, R2, serie }) {
  const Req = serie ? R1 + R2 : (R1 * R2) / (R1 + R2), i = U / Req;
  const i1 = serie ? i : U / R1, i2 = serie ? i : U / R2;
  return { Req, i, i1, i2, U1: R1 * i1, U2: R2 * i2, P1: R1 * i1 * i1, P2: R2 * i2 * i2, P: U * i };
}

// gás ideal monoatômico: P em 10⁵ Pa, V em litros, então P · V vale 100 J por unidade
export const transformacoes = [
  { id: "isobarica", nome: "Isobárica", fixo: "A pressão não muda" },
  { id: "isotermica", nome: "Isotérmica", fixo: "A temperatura não muda" },
  { id: "isocorica", nome: "Isocórica", fixo: "O volume não muda" },
  { id: "adiabatica", nome: "Adiabática", fixo: "Não há troca de calor" },
];
export function gas({ tipo, P1, V1, V2, P2, T1 = 300 }) {
  const g = 5 / 3;
  const v2 = tipo === "isocorica" ? V1 : V2;
  const p = (v) => (tipo === "isobarica" ? P1 : tipo === "isotermica" ? (P1 * V1) / v : P1 * (V1 / v) ** g);
  const p2 = tipo === "isocorica" ? P2 : p(v2);
  const dU = 150 * (p2 * v2 - P1 * V1);
  const W = { isobarica: 100 * P1 * (v2 - V1), isotermica: 100 * P1 * V1 * Math.log(v2 / V1), isocorica: 0, adiabatica: -dU }[tipo];
  return { p, P2: p2, V2: v2, T2: (T1 * p2 * v2) / (P1 * V1), dU: tipo === "isotermica" ? 0 : dU, W, Q: tipo === "adiabatica" ? 0 : dU * (tipo === "isotermica" ? 0 : 1) + W };
}
export const topoDe = (x) => [4, 6, 8, 10, 15, 20, 30, 50, 100].find((l) => l >= x * 1.08) ?? 250;

// ondas estacionárias: quantos quartos ou meios comprimentos de onda cabem em L
export const vibrantes = [
  { id: "corda", nome: "Corda presa", v: 200, vs: [50, 400, 10], pontas: "Nó nas duas pontas", cabem: (n) => [n, 2], forma: (u, n) => Math.sin(Math.PI * n * u) },
  { id: "aberto", nome: "Tubo aberto", v: 340, vs: [300, 360, 10], pontas: "Ventre nas duas pontas", cabem: (n) => [n, 2], forma: (u, n) => Math.cos(Math.PI * n * u) },
  { id: "fechado", nome: "Tubo fechado", v: 340, vs: [300, 360, 10], pontas: "Ventre na boca, nó no fundo", cabem: (n) => [2 * n - 1, 4], forma: (u, n) => Math.cos((Math.PI * (2 * n - 1) * u) / 2) },
];
// L em cm; k = número do harmônico, que no tubo fechado é sempre ímpar
export function vibrar({ meio, n, v, L }) {
  const [k, partes] = meio.cabem(n), onda = (partes * L) / 100 / k;
  const nos = [], ventres = [];
  for (let q = 0; q <= (partes === 2 ? 2 * k : k); q++) (Math.abs(meio.forma(q / (partes === 2 ? 2 * k : k), n)) < 1e-9 ? nos : ventres).push(q / (partes === 2 ? 2 * k : k));
  return { k, partes, onda, f: v / onda, f1: (v * 100) / (partes * L), nos, ventres };
}
