// O que o cabeçalho precisa saber de cada carta (arquivo leve: vai para o navegador).
const comuns = [["", "Início"], ["/aulas", "Aulas"], ["/aulas/auloes", "Aulões"], ["/provas", "Provas"], ["/simulado", "Simulado"]];

export const nomes = [
  { id: "ita", base: "", inicio: "/ita", nome: "ITA–IME", resumo: "ITA e IME", menu: [["", "Início"], ["/aulas", "Aulas"], ["/provas", "Provas"], ["/simulado", "Simulado"], ["/resolucoes", "Resoluções"]], vinculo: "o ITA ou o IME" },
  { id: "militares", base: "/militares", inicio: "/militares", nome: "Militares", resumo: "AFA, EFOMM, Escola Naval e EsPCEx", menu: comuns, vinculo: "a AFA, a EFOMM, a Escola Naval ou a EsPCEx" },
  { id: "fuvest", base: "/fuvest", inicio: "/fuvest", nome: "Fuvest", resumo: "Vestibular da USP", menu: comuns, vinculo: "a Fuvest ou a USP" },
  { id: "enem", base: "/enem", inicio: "/enem", nome: "Enem", resumo: "Exame Nacional do Ensino Médio", menu: comuns, vinculo: "o Enem, o Inep ou o MEC" },
];

// a página em que se escolhe a carta: ainda não pertence a nenhuma
const escolha = { id: "escolha", base: "", inicio: "/", menu: [], vinculo: "as instituições que aplicam os vestibulares" };

// endereço de um item do menu; o item sem caminho é o mapa da carta
export const rota = (carta, caminho) => (caminho ? carta.base + caminho : carta.inicio);

export const cartaDaPagina = (caminho) =>
  caminho === "/" ? escolha : nomes.find((c) => c.base && (caminho === c.base || caminho.startsWith(`${c.base}/`))) ?? nomes[0];
