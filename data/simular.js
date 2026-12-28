// Contas das simulações de Física. g = 10 m/s², como nos treinos.
import { numero } from "./graficos";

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

export { numero };

export function circuito({ U, R1, R2, serie }) {
  const Req = serie ? R1 + R2 : (R1 * R2) / (R1 + R2), i = U / Req;
  const i1 = serie ? i : U / R1, i2 = serie ? i : U / R2;
  return { Req, i, i1, i2, U1: R1 * i1, U2: R2 * i2, P1: R1 * i1 * i1, P2: R2 * i2 * i2, P: U * i };
}
