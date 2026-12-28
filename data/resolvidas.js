// Resoluções gratuitas escritas na própria página, pelo id de resolucoes.js. Resolução paga não entra aqui: o repositório é público.
// Texto entre $ é fórmula (KaTeX). blocos: texto, { tex }, { figura } (FigurasResolvidas.js) ou { resposta: [[condição, texto], ...] }.
export const resolvidas = {
  "ita-2027-f1-fis-13": {
    enunciado: "A massa $m$ de um méson, cujo alcance de interação é $r$, depende apenas de $\\hbar = h/2\\pi$, $c$ e $r$. Qual expressão para $m$ é dimensionalmente compatível?",
    alternativas: ["\\dfrac{\\hbar}{c\\,r}", "\\dfrac{\\hbar c}{r}", "\\dfrac{\\hbar}{c\\,r^2}", "\\dfrac{\\hbar c}{r^2}", "\\dfrac{\\hbar}{c^2 r}"],
    passos: [
      { titulo: "1. Unidade de cada grandeza", blocos: ["Queremos uma massa, então o resultado tem de dar kg. A unidade de $\\hbar$ é a mesma de $h$, pois $2\\pi$ é só um número.", { tex: "c \\to \\dfrac{\\text{m}}{\\text{s}}" }, { tex: "r \\to \\text{m}" }, { tex: "\\hbar \\to \\text{J}\\cdot\\text{s} = \\left(\\text{kg}\\,\\dfrac{\\text{m}^2}{\\text{s}^2}\\right)\\text{s} = \\dfrac{\\text{kg}\\cdot\\text{m}^2}{\\text{s}}" }] },
      { titulo: "2. Tirar o segundo: dividir ħ por c", blocos: [{ tex: "\\dfrac{\\hbar}{c} \\to \\dfrac{\\text{kg}\\cdot\\text{m}^{\\cancel{2}}}{\\cancel{\\text{s}}}\\cdot\\dfrac{\\cancel{\\text{s}}}{\\cancel{\\text{m}}} = \\text{kg}\\cdot\\text{m}" }] },
      { titulo: "3. Tirar o metro: dividir por r", blocos: [{ tex: "\\dfrac{\\hbar}{c\\,r} \\to \\dfrac{\\text{kg}\\cdot\\cancel{\\text{m}}}{\\cancel{\\text{m}}} = \\text{kg}" }] },
    ],
    resposta: { tex: "m = \\dfrac{\\hbar}{c\\,r}", letra: "A" },
    fim: ["O que isso quer dizer", "Essa é a relação de Yukawa, $r \\approx \\hbar/(mc)$: quanto mais pesada a partícula que leva a força, menor o alcance. Para o píon, $mc^2 \\approx 140\\ \\text{MeV}$ e $\\hbar c \\approx 197\\ \\text{MeV}\\cdot\\text{fm}$, então $r \\approx 197/140 \\approx 1{,}4\\ \\text{fm}$, a ordem de grandeza do tamanho de um núcleon."],
  },
  "ita-2027-f2-fis-d1": {
    destaque: "k_c = \\dfrac{MgL}{2}",
    enunciado: "Uma haste rígida e uniforme (massa $M$, comprimento $L$) está em pé, presa pela base a um cilindro de polímero que exerce o torque restaurador $\\tau_e = -k\\theta$, com $\\theta$ medido a partir da vertical. Ao aquecer, $k$ diminui.",
    itens: [
      "Ache $k_c$, abaixo do qual $\\theta = 0$ deixa de ser estável.",
      "Para $k/k_c > 0$ e $-\\pi/2 < \\theta < \\pi/2$, diga quantos são os equilíbrios e se cada um é estável ou instável.",
      "Esboce a energia potencial total $U(\\theta)$ em cada caso, com o zero gravitacional na base.",
    ],
    passos: [
      { titulo: "a) Comparar os torques", blocos: [
        "O peso atua no centro da haste, a $L/2$ da base, e tende a derrubar. O polímero tende a levantar:",
        { tex: "\\tau = Mg\\,\\dfrac{L}{2}\\sen\\theta - k\\theta" },
        "Para $\\theta$ pequeno, $\\sen\\theta \\approx \\theta$:",
        { tex: "\\tau \\approx \\left(\\dfrac{MgL}{2} - k\\right)\\theta" },
        "O equilíbrio é estável se o torque puxa a haste de volta, ou seja, se $k > MgL/2$.",
        { resposta: [["k_c = \\dfrac{MgL}{2}"]] },
      ] },
      { titulo: "b) Pontos de equilíbrio", blocos: [
        "No equilíbrio, $\\tau = 0$. Trocando $MgL/2$ por $k_c$:",
        { tex: "\\sen\\theta = \\dfrac{k}{k_c}\\,\\theta" },
        "As soluções são os cruzamentos da senoide com uma reta que passa pela origem.",
        { figura: "cruzamentos" },
        "Na origem, a senoide tem inclinação 1. A reta da origem até o ponto $(\\pi/2, 1)$ tem inclinação $2/\\pi$, e por isso os limites são 1 e $2/\\pi$.",
        "Para $\\theta > 0$: onde a senoide está acima da reta, o peso vence e a haste se afasta da vertical. Onde está abaixo, o polímero vence e ela volta.",
        { resposta: [
          ["k/k_c \\ge 1", "Um equilíbrio: $\\theta = 0$, estável."],
          ["2/\\pi < k/k_c < 1", "Três: $\\theta = 0$, instável, e $\\theta = \\pm\\theta_0$, estáveis, com $\\sen\\theta_0 = (k/k_c)\\,\\theta_0$."],
          ["0 < k/k_c \\le 2/\\pi", "Um equilíbrio: $\\theta = 0$, instável."],
        ] },
        "Em $k/k_c = 2/\\pi$, as soluções laterais seriam $\\pm\\pi/2$, que estão fora do intervalo aberto.",
      ] },
      { titulo: "c) Energia potencial", blocos: [
        "Some a gravitacional, com o centro da haste na altura $(L/2)\\cos\\theta$, e a elástica:",
        { tex: "U = Mg\\,\\dfrac{L}{2}\\cos\\theta + \\dfrac{k\\theta^2}{2} = k_c\\left(\\cos\\theta + \\dfrac{k}{k_c}\\,\\dfrac{\\theta^2}{2}\\right)" },
        "Mínimo de $U$ é equilíbrio estável; máximo é instável. Nos três casos, $U(0) = k_c$ (ponto em destaque).",
        { figura: "energias" },
        "As escalas verticais são diferentes: o que vale é a forma de cada curva.",
      ] },
    ],
  },
  "ime-2026-f1-fis-29": {
    destaque: "f_{\\text{bat}} \\approx 91\\ \\text{Hz}",
    enunciado: "Uma fonte parada emite som de $f_0 = 1000\\ \\text{Hz}$. Uma parede plana se afasta dela a $u = 34\\ \\text{m/s}$, e um drone, entre as duas, também se afasta da fonte, a $v = 17\\ \\text{m/s}$. O som no ar vai a $340\\ \\text{m/s}$ e a parede reflete tudo. Qual é, aproximadamente, a frequência de batimento que o drone percebe entre o som direto e o refletido?",
    figura: "drone",
    alternativas: ["132\\ \\text{Hz}", "66\\ \\text{Hz}", "81\\ \\text{Hz}", "91\\ \\text{Hz}", "101\\ \\text{Hz}"],
    passos: [
      { titulo: "Equação base: efeito Doppler", blocos: [{ tex: "f_{\\text{ouvida}} = f_{\\text{emitida}}\\cdot\\dfrac{V \\pm v_{\\text{ouvinte}}}{V \\pm v_{\\text{fonte}}}" }, "Escolha o sinal pensando: aproximar aumenta a frequência, afastar diminui. Aqui, $V = 340\\ \\text{m/s}$."] },
      { titulo: "1. Som direto", blocos: ["A fonte está parada e o drone se afasta dela:", { tex: "f_1 = 1000\\cdot\\dfrac{340 - 17}{340} = 950\\ \\text{Hz}" }] },
      { titulo: "2. Som que chega à parede", blocos: ["A parede é uma ouvinte que se afasta da fonte:", { tex: "f_p = 1000\\cdot\\dfrac{340 - 34}{340} = 900\\ \\text{Hz}" }] },
      { titulo: "3. Som refletido que chega ao drone", blocos: ["Agora a parede é uma fonte de 900 Hz. Ela se afasta do som que manda de volta (denominador $340 + 34$), e o drone vai de encontro a esse som (numerador $340 + 17$):", { tex: "f_2 = 900\\cdot\\dfrac{340 + 17}{340 + 34} = 900\\cdot\\dfrac{357}{374} \\approx 859\\ \\text{Hz}" }] },
      { titulo: "4. Batimento", blocos: ["É a diferença entre as duas frequências:", { tex: "f_{\\text{bat}} = |f_1 - f_2| = 950 - 859 = 91\\ \\text{Hz}" }] },
    ],
    resposta: { tex: "f_{\\text{bat}} \\approx 91\\ \\text{Hz}", letra: "D" },
    fim: ["Cuidado", "As distâncias de 20 m e 15 m do enunciado original não entram na conta: a frequência depende só das velocidades. E a parede conta duas vezes, primeiro como ouvinte e depois como fonte."],
  },
};
