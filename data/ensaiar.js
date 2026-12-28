// Contas e regras das simulações por matéria. Aqui não há desenho.
import { igual, numero } from "./graficos";

export { igual, numero };
const rad = (a) => (a * Math.PI) / 180;

// Matemática: chance de cada soma ao lançar n dados
export function somas(n) {
  let c = [1];
  for (let d = 0; d < n; d++) {
    const novo = Array(c.length + 6).fill(0);
    c.forEach((q, s) => { for (let f = 1; f <= 6; f++) novo[s + f] += q; });
    c = novo;
  }
  return c.map((q, s) => ({ soma: s, casos: q, chance: q / 6 ** n })).slice(n);
}

// Física: bloco solto em um plano inclinado, com g = 10 m/s²
export function plano({ a, m, me, mc }) {
  const P = m * 10, N = P * Math.cos(rad(a)), Px = P * Math.sin(rad(a)), max = me * N;
  const parado = Px <= max + 1e-9, atrito = parado ? Px : mc * N;
  return { P, N, Px, max, parado, atrito, ac: parado ? 0 : (Px - atrito) / m, critico: (Math.atan(me) * 180) / Math.PI };
}

// Química: N2O4 ⇌ 2 NO2. Kp = 0,15 a 25 °C e ΔH = +57,2 kJ/mol, tido como constante (van 't Hoff). P em atm.
export function equilibrio({ t, P }) {
  const T = t + 273.15, Kp = 0.15 * Math.exp((-57200 / 8.314) * (1 / T - 1 / 298.15));
  const alfa = Math.sqrt(Kp / (Kp + 4 * P));
  const no2 = ((2 * alfa) / (1 + alfa)) * P;
  return { Kp, alfa, no2, n2o4: P - no2, volume: ((1 + alfa) * T) / P };
}

// Biologia: frequência de A ao longo das gerações, com a chance de cada genótipo deixar descendentes
export function selecao({ p, AA, Aa, aa }, geracoes = 60) {
  const lista = [p];
  for (let i = 0; i < geracoes; i++) {
    const a = lista.at(-1), b = 1 - a, media = a * a * AA + 2 * a * b * Aa + b * b * aa;
    lista.push((a * a * AA + a * b * Aa) / media);
  }
  return lista;
}

// Geografia: declinação do Sol pela fórmula de Cooper. dia: 1 a 365
export function solDoDia({ dia, lat }) {
  const dec = 23.45 * Math.sin(rad((360 / 365) * (284 + dia)));
  const c = Math.max(-1, Math.min(1, -Math.tan(rad(lat)) * Math.tan(rad(dec))));
  return { dec, horas: (Math.acos(c) * 24) / Math.PI, altura: Math.max(0, 90 - Math.abs(lat - dec)), meia: (Math.acos(c) * 180) / Math.PI };
}
const meses = [["janeiro", 31], ["fevereiro", 28], ["março", 31], ["abril", 30], ["maio", 31], ["junho", 30], ["julho", 31], ["agosto", 31], ["setembro", 30], ["outubro", 31], ["novembro", 30], ["dezembro", 31]];
export function dataDe(dia) {
  let d = dia;
  for (const [nome, n] of meses) { if (d <= n) return `${d === 1 ? "1º" : d} de ${nome}`; d -= n; }
}
// começo aproximado das estações; [no Sul, no Norte]
export const estacoes = (dia) => (dia < 79 || dia >= 355 ? ["verão", "inverno"] : dia < 172 ? ["outono", "primavera"] : dia < 265 ? ["inverno", "verão"] : ["primavera", "outono"]);

// Português: crase. A preposição do verbo encontra (ou não) um artigo no lugar.
export const verbos = [
  { id: "vou", texto: "Vou", prep: "a", regra: "“Ir” pede a preposição a." },
  { id: "refiro", texto: "Refiro-me", prep: "a", regra: "“Referir-se” pede a preposição a." },
  { id: "volto", texto: "Volto", prep: "de", regra: "“Voltar”, com o lugar de onde se vem, pede a preposição de." },
  { id: "conheco", texto: "Conheço", prep: "", regra: "“Conhecer” não pede preposição." },
];
export const lugares = [
  { id: "praia", nome: "praia", art: "a", regra: "“Praia” é feminina e está com artigo: a praia." },
  { id: "bahia", nome: "Bahia", art: "a", regra: "Diz-se “a Bahia”, com artigo." },
  { id: "roma", nome: "Roma", art: "", regra: "“Roma” não leva artigo: ninguém diz “a Roma é linda”." },
  { id: "cesares", nome: "Roma dos Césares", art: "a", regra: "Com uma característica junto, a cidade ganha artigo: a Roma dos Césares." },
  { id: "museu", nome: "museu", art: "o", regra: "“Museu” é masculino: o artigo é o, e a + o dá ao." },
  { id: "esta", nome: "esta cidade", art: "", regra: "Antes de “esta” não cabe artigo." },
  { id: "aquela", nome: "aquela cidade", art: "", regra: "A preposição a se junta ao a que começa “aquela”: àquela." },
  { id: "uma", nome: "uma cidade", art: "", regra: "“Uma” já é artigo, indefinido. Não cabe outro." },
  { id: "historicas", nome: "cidades históricas", art: "", regra: "O nome está no plural e sem artigo: sobra só a preposição." },
  { id: "as", nome: "cidades históricas do Brasil", art: "as", regra: "Aqui há artigo no plural: as cidades históricas do Brasil." },
  { id: "minha", nome: "minha cidade", art: "a?", regra: "Antes de possessivo feminino no singular, o artigo é opcional." },
];
const juntar = (prep, art) => ({ a: { "": "a", a: "à", as: "às", o: "ao" }, de: { "": "de", a: "da", as: "das", o: "do" }, "": { "": "", a: "a", as: "as", o: "o" } })[prep][art];
export function crase(verbo, lugar) {
  const { prep } = verbo;
  let formas;
  if (lugar.id === "aquela" && prep) formas = [prep === "a" ? "àquela cidade" : "daquela cidade"];
  else if (lugar.id === "esta" && prep === "de") formas = ["desta cidade"];
  else formas = (lugar.art === "a?" ? ["a", ""] : [lugar.art]).map((art) => `${juntar(prep, art)} ${lugar.nome}`.trim());
  const tem = /^à/.test(formas[0]);
  return {
    frases: formas.map((f) => `${verbo.texto} ${f}.`),
    tem, opcional: tem && formas.length > 1,
    soma: lugar.id === "aquela" ? [prep || "sem preposição", "aquela"] : [prep || "sem preposição", lugar.art === "a?" ? "a (opcional)" : lugar.art || "sem artigo"],
  };
}

// Inglês
export const sujeitos = [["I", "I"], ["she", "She"], ["they", "They"]];
export const acoes = [
  { id: "work", formas: ["work", "works", "working", "worked", "worked"], resto: "here" },
  { id: "study", formas: ["study", "studies", "studying", "studied", "studied"], resto: "English" },
  { id: "write", formas: ["write", "writes", "writing", "wrote", "written"], resto: "letters" },
  { id: "speak", formas: ["speak", "speaks", "speaking", "spoke", "spoken"], resto: "French" },
];
// marca: onde a ação fica na linha, de 0 (passado) a 100 (futuro); o agora é 50
export const tempos = [
  { id: "ps", nome: "Simple present", quando: "every day", marca: { pontos: [14, 26, 38, 50, 62, 74, 86] }, uso: "Hábito ou fato: se repete, sem dizer que é agora." },
  { id: "pc", nome: "Present continuous", quando: "now", marca: { faixa: [40, 60] }, uso: "Está em andamento agora." },
  { id: "pp", nome: "Present perfect", quando: "before", marca: { incerto: [12, 44], ate: 50 }, uso: "Aconteceu em algum momento até agora. Não cabe dizer quando: “yesterday” pede o simple past." },
  { id: "sp", nome: "Simple past", quando: "yesterday", marca: { pontos: [28] }, uso: "Terminou, em um momento definido do passado." },
  { id: "pastc", nome: "Past continuous", quando: "when he called", marca: { faixa: [18, 40], corte: 29, legenda: "he called" }, uso: "Estava em andamento quando outra coisa aconteceu." },
  { id: "pastp", nome: "Past perfect", quando: "before he arrived", marca: { pontos: [16], corte: 34, legenda: "he arrived" }, uso: "O passado do passado: veio antes de outro fato passado." },
  { id: "f", nome: "Simple future", quando: "tomorrow", marca: { pontos: [74] }, uso: "Previsão, promessa ou decisão tomada na hora." },
  { id: "g", nome: "Going to", quando: "next week", marca: { pontos: [80], de: 50 }, uso: "Plano já feito, ou previsão com um sinal à vista." },
];
export function frase({ tempo, sujeito, acao, forma }) {
  const [base, s, ing, past, pp] = acao.formas, ela = sujeito === "she", eu = sujeito === "I";
  const be = eu ? "am" : ela ? "is" : "are", foi = sujeito === "they" ? "were" : "was", have = ela ? "has" : "have";
  // [auxiliar, verbo com auxiliar, verbo da afirmação sem auxiliar]
  const [aux, v, so] = {
    ps: [ela ? "does" : "do", base, ela ? s : base], pc: [be, ing], pp: [have, pp], sp: ["did", base, past], pastc: [foi, ing], pastp: ["had", pp], f: ["will", base], g: [be, `going to ${base}`],
  }[tempo.id];
  const nega = { am: "am not", will: "won't" }[aux] ?? `${aux}n't`;
  const fim = `${acao.resto} ${tempo.quando}`, S = sujeito === "I" ? "I" : sujeito[0].toUpperCase() + sujeito.slice(1);
  if (forma === "?") return `${aux[0].toUpperCase()}${aux.slice(1)} ${sujeito} ${v} ${fim}?`;
  if (forma === "-") return `${S} ${nega} ${v} ${fim}.`;
  return so ? `${S} ${so} ${fim}.` : `${S} ${aux} ${v} ${fim}.`;
}
export const receita = { ps: "do ou does só na negativa e na pergunta; na afirmação, she leva -s", pc: "am, is ou are + verbo com -ing", pp: "have ou has + particípio", sp: "verbo no passado; did só na negativa e na pergunta, com o verbo na forma base", pastc: "was ou were + verbo com -ing", pastp: "had + particípio", f: "will + verbo na forma base", g: "am, is ou are + going to + verbo na forma base" };

// Filosofia: silogismo. Cada "mundo" diz quais das 7 regiões dos três círculos têm alguém (bits: A = 1, B = 2, C = 4).
export const formas = [["todo", "Todo"], ["nenhum", "Nenhum"], ["algum", "Algum"], ["algumnao", "Algum… não"]];
const vale = (q, x, y, mundo) => {
  const em = mundo.filter((r) => r & x);
  return { todo: em.every((r) => r & y), nenhum: em.every((r) => !(r & y)), algum: em.some((r) => r & y), algumnao: em.some((r) => !(r & y)) }[q];
};
const mundos = Array.from({ length: 127 }, (_, i) => [1, 2, 3, 4, 5, 6, 7].filter((r) => (i + 1) & (1 << (r - 1))))
  .filter((m) => [1, 2, 4].every((g) => m.some((r) => r & g))) // como em Aristóteles, nenhum grupo é vazio
  .sort((a, b) => a.length - b.length);
export function silogismo({ q1, q2, q3, troca }) {
  const [x, y] = troca ? [4, 2] : [2, 4];
  const possiveis = mundos.filter((m) => vale(q1, 1, 2, m) && vale(q2, x, y, m));
  const contra = possiveis.find((m) => !vale(q3, 1, 4, m));
  return { valido: !contra, mundo: contra ?? possiveis.at(-1), sempre: possiveis.every((m) => !vale(q3, 1, 4, m)) };
}
export const escrita = (q, [s], [p]) => ({ todo: `Todo ${s} é ${p}`, nenhum: `Nenhum ${s} é ${p}`, algum: `Algum ${s} é ${p}`, algumnao: `Algum ${s} não é ${p}` })[q];

// Literatura: escansão. "tonica" é a posição da última sílaba tônica; "junta" traz os encontros que o metro pede.
export const versos = [
  { obra: "Canção do exílio, de Gonçalves Dias", palavras: ["Mi-nha", "ter-ra", "tem", "pal-mei-ras"], tonica: 6, metro: 7 },
  { obra: "Canção do exílio, de Gonçalves Dias", palavras: ["On-de", "can-ta", "o", "sa-bi-á"], tonica: 7, metro: 7 },
  { obra: "Os Lusíadas, de Camões", palavras: ["As", "ar-mas", "e", "os", "ba-rões", "as-si-na-la-dos"], tonica: 10, metro: 10 },
  { obra: "Soneto de Camões", palavras: ["A-mor", "é", "fo-go", "que", "ar-de", "sem", "se", "ver"], tonica: 10, metro: 10 },
  { obra: "As pombas, de Raimundo Correia", palavras: ["Vai-se", "a", "pri-mei-ra", "pom-ba", "des-per-ta-da"], tonica: 10, metro: 10 },
  { obra: "Autopsicografia, de Fernando Pessoa", palavras: ["O", "po-e-ta", "é", "um", "fin-gi-dor"], tonica: 8, metro: 7 },
];
export const metros = { 5: "redondilha menor", 7: "redondilha maior", 10: "decassílabo", 12: "alexandrino" };
export function escandir(verso, juntas) {
  const silabas = verso.palavras.flatMap((p) => p.split("-").map((texto, i, t) => ({ texto, fim: i === t.length - 1 })));
  // cabe juntar quando uma palavra termina em vogal e a seguinte começa em vogal
  const encontros = silabas.flatMap((s, i) => (s.fim && silabas[i + 1] && /[aeiouáéíóúâêô]$/i.test(s.texto) && /^[aeiouáéíóúâêô]/i.test(silabas[i + 1].texto) ? [i] : []));
  const feitas = juntas.filter((i) => encontros.includes(i));
  let n = 0;
  const poeticas = silabas.map((s, i) => ({ ...s, n: feitas.includes(i - 1) ? n : ++n }));
  return { silabas: poeticas, encontros, feitas, total: poeticas[verso.tonica].n };
}

// Redação do Enem: dois corretores, cinco competências de 0 a 200
export function duasNotas(a, b) {
  const soma = (l) => l.reduce((x, y) => x + y, 0), A = soma(a), B = soma(b);
  const longe = a.flatMap((x, i) => (Math.abs(x - b[i]) > 80 ? [i] : []));
  return { A, B, media: (A + B) / 2, longe, total: Math.abs(A - B) > 100, terceiro: Math.abs(A - B) > 100 || longe.length > 0 };
}
