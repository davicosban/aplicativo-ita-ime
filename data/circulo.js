// Ângulos em graus. Os notáveis têm valor exato; os outros, arredondado.
export const notaveis = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
const mdc = (a, b) => (b ? mdc(b, a % b) : a);

export function radianos(g) {
  if (g === 0) return "0";
  const d = mdc(g, 180), n = g / d, b = 180 / d;
  return `${n === 1 ? "" : n}π${b === 1 ? "" : `/${b}`}`;
}
// ângulo do primeiro quadrante com os mesmos valores, a menos do sinal
export const reduzir = (g) => (g <= 90 ? g : g <= 180 ? 180 - g : g <= 270 ? g - 180 : 360 - g);
const exatos = { sen: { 0: "0", 30: "1/2", 45: "√2/2", 60: "√3/2", 90: "1" }, tg: { 0: "0", 30: "√3/3", 45: "1", 60: "√3" } };
const comSinal = (t, negativo) => (negativo && t !== "0" ? `−${t}` : t);
const redondo = (x) => x.toLocaleString("pt-BR", { maximumFractionDigits: 3 }).replace("-", "−");

export function valores(g) {
  const r = reduzir(g), rad = (g * Math.PI) / 180, notavel = exatos.sen[r] !== undefined;
  const sen = Math.sin(rad), cos = Math.cos(rad), tg = Math.tan(rad);
  return {
    x: cos, y: sen, tg, notavel, reduzido: r,
    sen: notavel ? comSinal(exatos.sen[r], g > 180) : redondo(sen),
    cos: notavel ? comSinal(exatos.sen[90 - r], g > 90 && g < 270) : redondo(cos),
    tangente: r === 90 ? "não existe" : notavel ? comSinal(exatos.tg[r], (g > 90 && g < 180) || g > 270) : redondo(tg),
  };
}
export const lugar = (g) => ({ 0: "no eixo dos cossenos, à direita", 90: "no eixo dos senos, em cima", 180: "no eixo dos cossenos, à esquerda", 270: "no eixo dos senos, embaixo" })[g] ?? `${Math.ceil(g / 90)}º quadrante`;
export const conta = (g) => (g <= 90 ? null : g <= 180 ? `180° − ${g}° = ${180 - g}°` : g <= 270 ? `${g}° − 180° = ${g - 180}°` : `360° − ${g}° = ${360 - g}°`);
