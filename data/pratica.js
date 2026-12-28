// O que treinar em cada tópico: [matéria, trecho do endereço do tópico, nome, caminho dentro de /aulas]. Vale para todas as cartas.
const pares = [
  ["fisica", /^(cinematica|movimento|mecanica)$/, "Problemas de cinemática", "/treino-de-fisica#cinematica"],
  ["fisica", /^(leis-de-newton|mecanica)$/, "Problemas de forças", "/treino-de-fisica#forcas"],
  ["fisica", /^(mecanica|trabalho|impulso)/, "Problemas de energia e quantidade de movimento", "/treino-de-fisica#energia"],
  ["fisica", /^(hidrostatica|termologia|calor)/, "Problemas de fluidos e calor", "/treino-de-fisica#calor"],
  ["fisica", /^(eletrodinamica|eletricidade)/, "Problemas de eletricidade", "/treino-de-fisica#eletricidade"],
  ["fisica", /^(ondas|ondulatoria|mhs|optica$)/, "Problemas de ondas e óptica", "/treino-de-fisica#ondas"],
  ["fisica", /^medidas/, "Conversor de unidades", "/formulas/unidades"],
  ["matematica", /logaritmo/, "Contas com logaritmos", "/treino-de-contas#logaritmos"],
  ["matematica", /exponencial/, "Contas com potências", "/treino-de-contas#potencias"],
  ["matematica", /^trigonometria/, "Seno, cosseno e tangente de cabeça", "/treino-de-contas#trigonometria"],
  ["matematica", /^(funcoes|conjuntos-e-funcoes|polinomios)/, "Equações de cabeça", "/treino-de-contas#equacoes"],
  ["matematica", /^porcentagem/, "Contas de porcentagem", "/treino-de-contas#porcentagem"],
  ["matematica", /^(razao|probabilidade)/, "Contas com frações", "/treino-de-contas#fracoes"],
  ["matematica", /^matematica-basica/, "Contas sem calculadora", "/treino-de-contas"],
  ["quimica", /estequiometria/, "Balanceamento de equações", "/balanceamento"],
  ["quimica", /^eletroquimica/, "Balanceamento por oxirredução", "/balanceamento#redox"],
  ["quimica", /(tabela|ligacoes-quimicas)/, "Fichas dos símbolos", "/fichas/elementos"],
  ["quimica", /(tabela)/, "Tabela periódica", "/formulas/tabela-periodica"],
  ["quimica", /^(acidos|funcoes-inorganicas)/, "Fichas dos íons", "/fichas/ions"],
  ["portugues", /figuras/, "Fichas das figuras de linguagem", "/fichas/figuras"],
  ["portugues", /^(gramatica|sintaxe|redacao)/, "Fichas dos conectivos", "/fichas/conectivos"],
  ["redacao", /./, "Fichas dos conectivos", "/fichas/conectivos"],
  ["ingles", /^(leitura|curso)/, "Fichas dos falsos cognatos", "/fichas/falsos-cognatos"],
  ["linguas", /ingles|cognatos/, "Fichas dos falsos cognatos do inglês", "/fichas/falsos-cognatos"],
];

export const praticaDo = (materia, topico) => pares.filter(([m, t]) => m === materia && t.test(topico)).map(([, , nome, href]) => ({ nome, href }));

// na página da matéria, os baralhos que não são de fórmulas
export const baralhosDaMateria = { quimica: [["Fichas dos íons", "ions"]], portugues: [["Fichas dos conectivos", "conectivos"], ["Fichas das figuras", "figuras"]], ingles: [["Fichas dos falsos cognatos", "falsos-cognatos"]], linguas: [["Fichas dos falsos cognatos", "falsos-cognatos"]], historia: [["Fichas das datas", "datas"]] };
