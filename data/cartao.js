// Cartão-resposta do simulado: { n: questões, inicio: número da primeira, r: { 0: "A", … } }. Fica no navegador e pode ter sido mexido.
export const letras = ["A", "B", "C", "D", "E"];
export const maximo = 200;

const inteiro = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
export function cartaoValido(c) {
  if (!c || typeof c !== "object" || !inteiro(c.n, 1, maximo) || !inteiro(c.inicio, 1, 999)) return null;
  const r = {};
  for (let i = 0; i < c.n; i++) if (letras.includes(c.r?.[i])) r[i] = c.r[i];
  return { n: c.n, inicio: c.inicio, r };
}

// "1-A 2-C 3 anulada" ou "ACX": só as letras importam; X marca anulada. Qualquer outra coisa é devolvida em "estranho".
export function lerGabarito(texto) {
  const limpo = String(texto).toUpperCase().replace(/ANULAD[AO]S?/g, "X").replace(/[\d\s.,;:|/()\-–—*ºª]/g, "");
  const estranho = limpo.match(/[^A-EX]/)?.[0] ?? null;
  return { letras: [...limpo.replace(/[^A-EX]/g, "")], estranho };
}

export function corrigir(cartao, gabarito) {
  const questoes = Array.from({ length: cartao.n }, (_, i) => {
    const marcada = cartao.r[i] ?? null, certa = gabarito[i];
    return { numero: cartao.inicio + i, marcada, certa, estado: certa === "X" ? "anulada" : !marcada ? "branco" : marcada === certa ? "certa" : "errada" };
  });
  return { questoes, acertos: questoes.filter((q) => q.estado === "certa" || q.estado === "anulada").length };
}
