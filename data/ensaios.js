// As simulações de cada matéria. "materias" são os endereços da matéria nas cartas; as já existentes entram pelo caminho.
import { temConicas } from "./conicas";

export const ensaios = [
  { id: "dados", materias: ["matematica"], topicos: /^(combinatoria|probabilidade|contagem)/, nome: "Lançar dados", destaque: "2 + 5 = 7", texto: "Lance uma vez, depois mil, e veja o resultado chegar perto da chance calculada." },
  { id: "juros", materias: ["matematica"], topicos: /juros|^progress|^sequencias|exponencial/, nome: "Juros simples e compostos", destaque: "(1 + i)ⁿ", texto: "Mude a taxa e o tempo e veja a distância entre os dois crescer." },
  { id: "triangulo", materias: ["matematica"], topicos: /^geometria-(plana|analitica)$/, nome: "Pontos notáveis do triângulo", destaque: "G, I, O, H", texto: "Mude os ângulos e veja onde ficam o baricentro, o incentro, o circuncentro e o ortocentro." },
  { id: "complexos", materias: ["matematica"], topicos: /numeros-complexos/, nome: "Números complexos no plano", destaque: "z · w", texto: "Multiplicar é girar. Veja também as potências em espiral e as raízes em polígono.", fora: ["enem"] },
  { id: "rampa", materias: ["fisica"], topicos: /^(mecanica|leis-de-newton|fisica-para-militares)$/, nome: "Bloco na rampa, com atrito", destaque: "P · sen θ", texto: "Aumente o ângulo até o bloco descer. Ele está parado no começo, e g = 10 m/s²." },
  { id: "colisoes", materias: ["fisica"], topicos: /colisoes|^mecanica$/, nome: "Colisões", destaque: "m₁v₁ + m₂v₂", texto: "Escolha massas, velocidades e o tipo de choque." },
  { id: "mola", materias: ["fisica"], topicos: /harmonico|^mhs|^ondas/, nome: "Massa presa a uma mola", destaque: "2π√(m/k)", texto: "Solte o bloco e acompanhe a posição e a energia. Ele sai do repouso." },
  { id: "refracao", materias: ["fisica"], topicos: /^optica$/, nome: "Refração e reflexão total", destaque: "sen i ÷ sen r", texto: "Aumente o ângulo saindo da água para o ar até a luz não conseguir sair." },
  { id: "campo", materias: ["fisica"], topicos: /^(eletrostatica|eletricidade)$/, nome: "Campo elétrico de duas cargas", destaque: "kq ÷ d²", texto: "Troque o sinal e o tamanho das cargas e veja as linhas de campo mudarem." },
  { id: "equilibrio", materias: ["quimica"], topicos: /equilibrio/, nome: "Equilíbrio químico", destaque: "N₂O₄ ⇌ 2 NO₂", texto: "Mude a temperatura e a pressão e veja para que lado a reação vai." },
  { id: "pilha", materias: ["quimica"], topicos: /^eletroquimica/, nome: "Montar uma pilha", destaque: "1,10 V", texto: "Escolha dois metais e veja quem perde elétrons e quantos volts a pilha dá." },
  { id: "meia-vida", materias: ["quimica"], topicos: /^radioatividade/, nome: "Meia-vida", destaque: "N₀ ÷ 2ˣ", texto: "Passe o tempo e veja os átomos decaírem." },
  { id: "bohr", materias: ["quimica"], topicos: /^(atomistica|atomo)/, nome: "Átomo de Bohr", destaque: "n = 3 → 2", texto: "Mude o elétron de camada no hidrogênio e veja a cor da luz." },
  { id: "selecao", materias: ["biologia"], topicos: /^(evolucao|genetica)$/, nome: "Seleção natural", destaque: "p² + 2pq + q²", texto: "Escolha quem deixa mais descendentes e acompanhe os alelos por 60 gerações." },
  { id: "crase", materias: ["portugues"], topicos: /^(gramatica|sintaxe)/, nome: "Quando há crase", destaque: "a + a = à", texto: "Troque o verbo e o lugar: a frase se ajusta e o motivo aparece." },
  { id: "verso", materias: ["artes", "literatura"], senao: "portugues", topicos: /literatura|literarias|nebulosas/, nome: "Contar sílabas de um verso", destaque: "ca-sa‿a-ber-ta", texto: "Junte as vogais que se encontram e descubra o metro." },
  { id: "tempos-verbais", materias: ["ingles", "linguas"], topicos: /^(gramatica$|gramatica-do-ingles|curso)/, nome: "Tempos verbais do inglês", destaque: "have written", texto: "Troque o tempo, o sujeito e a forma e veja onde a ação fica na linha do tempo." },
  { id: "mesmo-ano", materias: ["historia"], topicos: /^(brasil|america|revolucoes|idade-moderna|seculo|guerras|republica|ditadura|renascimento)/, nome: "O que acontecia no mesmo ano", destaque: "1822", texto: "Arraste o ano, de 1500 a 2000, e compare o Brasil com o resto do mundo." },
  { id: "estacoes", materias: ["geografia"], topicos: /^(cartografia|clima)/, nome: "Estações e duração do dia", destaque: "23,5°", texto: "Escolha a data e o lugar e veja quanto tempo ele passa na parte iluminada da Terra." },
  { id: "silogismo", materias: ["filosofia"], topicos: /^filosofia-antiga/, nome: "O argumento é válido?", destaque: "A, B ∴ C", texto: "Monte duas premissas e uma conclusão, como nos silogismos de Aristóteles." },
  { id: "correcao", materias: ["redacao"], topicos: /^como-a-redacao/, nome: "A nota dos dois corretores", destaque: "920", texto: "Dê as notas dos dois corretores e veja a média ou a ida para o terceiro." },
];

const cabe = (e, carta, slug) => !e.fora?.includes(carta.id) && (e.materias.includes(slug) || (e.senao === slug && !carta.materias.some((m) => e.materias.includes(m.slug))));
const novasDe = (carta, slug) => ensaios.filter((e) => cabe(e, carta, slug));

const antigas = (carta) => ({
  matematica: [["Escrever uma função e ver o gráfico", "/formulas/graficos"], ["Círculo trigonométrico", "/formulas/circulo-trigonometrico"], ...(temConicas(carta) ? [["Cônicas", "/formulas/conicas"]] : [])],
  fisica: [["Lançamento oblíquo", "/formulas/simulacoes#lancamento"], ["Circuito com resistores", "/formulas/simulacoes#circuito"], ["Transformações gasosas", "/formulas/simulacoes#gases"], ["Ondas em cordas e tubos", "/formulas/simulacoes#ondas"], ["Lentes e espelhos", "/formulas/simulacoes#optica"]],
  quimica: [["Curva de titulação", "/formulas/titulacao"]],
  biologia: [["Quadro de cruzamentos", "/cruzamentos"]],
});

// tudo o que dá para simular na carta: [{ materia, novas, outras }]
export const simulacoesDe = (carta) => carta.materias.map((materia) => ({ materia, novas: novasDe(carta, materia.slug), outras: antigas(carta)[materia.slug] ?? [] }));
export const simulacoesDaMateria = (carta, slug) => simulacoesDe(carta).find((s) => s.materia.slug === slug);
export const ensaiosDoTopico = (carta, slug, topico) => novasDe(carta, slug).filter((e) => e.topicos.test(topico)).map((e) => ({ nome: e.nome, href: `/simulacoes/${slug}#${e.id}` }));
export function descricaoDasSimulacoes(carta, slug) {
  const s = simulacoesDaMateria(carta, slug);
  return s ? { title: `Simulações de ${s.materia.nome}`, description: s.novas.map((e) => `${e.nome}: ${e.texto[0].toLowerCase()}${e.texto.slice(1)}`).join(" ") } : {};
}
