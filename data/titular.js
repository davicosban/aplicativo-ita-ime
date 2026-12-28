// Titulação de um ácido monoprótico com NaOH, a 25 °C: balanço de cargas resolvido por bisseção, sem aproximação.
import { igual, numero } from "./graficos";

const Kw = 1e-14;
export const acidos = [
  { id: "forte", nome: "Ácido forte (HCl)", Ka: Infinity },
  { id: "fraco", nome: "Ácido fraco (acético)", Ka: 1.8e-5 },
];
export const indicadores = [
  { id: "metila", nome: "Alaranjado de metila", de: 3.1, ate: 4.4, antes: "vermelho", depois: "amarelo" },
  { id: "bromotimol", nome: "Azul de bromotimol", de: 6, ate: 7.6, antes: "amarelo", depois: "azul" },
  { id: "fenolftaleina", nome: "Fenolftaleína", de: 8.2, ate: 10, antes: "incolor", depois: "rosa" },
];

// Ca e Cb em mol/L, volumes em mL
export function ph({ Ca, Va, Cb, Ka }, Vb) {
  const V = Va + Vb, acido = (Ca * Va) / V, sodio = (Cb * Vb) / V;
  let de = 0, ate = 14;
  for (let i = 0; i < 50; i++) {
    const meio = (de + ate) / 2, H = 10 ** -meio;
    const carga = sodio + H - Kw / H - acido * (Ka === Infinity ? 1 : Ka / (Ka + H));
    if (carga > 0) de = meio; else ate = meio;
  }
  return (de + ate) / 2;
}
export const equivalencia = ({ Ca, Va, Cb }) => (Ca * Va) / Cb;
export const larguras = [10, 20, 50, 100, 200, 500];
export const larguraDe = (veq) => larguras.find((l) => l >= 1.6 * veq) ?? 500;
export const cor = (i, valor) => (valor < i.de ? i.antes : valor > i.ate ? i.depois : "na viragem");
export { igual, numero };
