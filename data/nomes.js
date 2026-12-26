// O que o cabeçalho precisa saber de cada carta (arquivo leve: vai para o navegador).
const comuns = [["", "Início"], ["/aulas", "Aulas"], ["/aulas/auloes", "Aulões"], ["/provas", "Provas"], ["/simulado", "Simulado"]];

export const nomes = [
  { id: "ita", base: "", nome: "ITA–IME", resumo: "ITA e IME", menu: [["", "Início"], ["/aulas", "Aulas"], ["/provas", "Provas"], ["/simulado", "Simulado"], ["/resolucoes", "Resoluções"]], vinculo: "o ITA ou o IME" },
  { id: "militares", base: "/militares", nome: "Militares", resumo: "AFA, EFOMM, Escola Naval e EsPCEx", menu: comuns, vinculo: "a AFA, a EFOMM, a Escola Naval ou a EsPCEx" },
  { id: "fuvest", base: "/fuvest", nome: "Fuvest", resumo: "Vestibular da USP", menu: comuns, vinculo: "a Fuvest ou a USP" },
];

export const cartaDaPagina = (caminho) =>
  nomes.find((c) => c.base && (caminho === c.base || caminho.startsWith(`${c.base}/`))) ?? nomes[0];
