// Resoluções gratuitas escritas na própria página, pelo id de resolucoes.js. Resolução paga não entra aqui: o repositório é público.
// Texto entre $ é fórmula (KaTeX).
export const resolvidas = {
  "ita-2027-f1-fis-13": {
    enunciado: "A massa $m$ de um méson, cujo alcance de interação é $r$, depende apenas de $\\hbar = h/2\\pi$, $c$ e $r$. Qual expressão para $m$ é dimensionalmente compatível?",
    alternativas: ["\\dfrac{\\hbar}{c\\,r}", "\\dfrac{\\hbar c}{r}", "\\dfrac{\\hbar}{c\\,r^2}", "\\dfrac{\\hbar c}{r^2}", "\\dfrac{\\hbar}{c^2 r}"],
    passos: [
      { titulo: "Unidade de cada grandeza", texto: "Queremos uma massa, então o resultado tem de dar kg. A unidade de $\\hbar$ é a mesma de $h$, pois $2\\pi$ é só um número.", contas: ["c \\to \\dfrac{\\text{m}}{\\text{s}}", "r \\to \\text{m}", "\\hbar \\to \\text{J}\\cdot\\text{s} = \\left(\\text{kg}\\,\\dfrac{\\text{m}^2}{\\text{s}^2}\\right)\\text{s} = \\dfrac{\\text{kg}\\cdot\\text{m}^2}{\\text{s}}"] },
      { titulo: "Tirar o segundo: dividir ħ por c", contas: ["\\dfrac{\\hbar}{c} \\to \\dfrac{\\text{kg}\\cdot\\text{m}^{\\cancel{2}}}{\\cancel{\\text{s}}}\\cdot\\dfrac{\\cancel{\\text{s}}}{\\cancel{\\text{m}}} = \\text{kg}\\cdot\\text{m}"] },
      { titulo: "Tirar o metro: dividir por r", contas: ["\\dfrac{\\hbar}{c\\,r} \\to \\dfrac{\\text{kg}\\cdot\\cancel{\\text{m}}}{\\cancel{\\text{m}}} = \\text{kg}"] },
    ],
    resposta: { tex: "m = \\dfrac{\\hbar}{c\\,r}", letra: "A" },
    sentido: "Essa é a relação de Yukawa, $r \\approx \\hbar/(mc)$: quanto mais pesada a partícula que leva a força, menor o alcance. Para o píon, $mc^2 \\approx 140\\ \\text{MeV}$ e $\\hbar c \\approx 197\\ \\text{MeV}\\cdot\\text{fm}$, então $r \\approx 197/140 \\approx 1{,}4\\ \\text{fm}$, a ordem de grandeza do tamanho de um núcleon.",
  },
};
