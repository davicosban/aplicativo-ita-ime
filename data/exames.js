// Endereços oficiais achados por busca. Esses sites não abriram no ambiente em que a página foi feita:
// conferir cada link e a lista de matérias no edital antes de confiar neles.
export const militares = [
  { id: "afa", nome: "AFA", inteiro: "Academia da Força Aérea", materias: ["matematica", "fisica", "portugues", "ingles"], provas: "https://www.fab.mil.br/admissao/militares-de-carreira/afa/exames_anteriores_afa/" },
  { id: "efomm", nome: "EFOMM", inteiro: "Escola de Formação de Oficiais da Marinha Mercante", materias: ["matematica", "fisica", "portugues", "ingles"], provas: "https://www.marinha.mil.br/ciaga/efommadmissao" },
  { id: "en", nome: "Escola Naval", inteiro: "Marinha do Brasil", materias: ["matematica", "fisica", "portugues", "ingles"], provas: "https://www.marinha.mil.br/sspm/escola-naval/a-en-provag" },
  { id: "espcex", nome: "EsPCEx", inteiro: "Escola Preparatória de Cadetes do Exército", materias: ["matematica", "fisica", "portugues", "ingles", "quimica", "historia", "geografia"], provas: "https://www.espcex.eb.mil.br" },
];

export const fuvest = {
  acervo: "https://www.fuvest.br/acervo/",
  anos: [2026, 2025].map((ano) => ({ ano, href: `https://www.fuvest.br/acervo-vestibular-${ano}/` })),
  obras: "https://www.fuvest.br/fuvest-renova-sua-lista-de-leituras-obrigatorias-para-o-vestibular-2026-2029/",
};

export const autoras = {
  "Conselhos à minha filha": "Nísia Floresta",
  "Nebulosas": "Narcisa Amália",
  "Memórias de Martha": "Julia Lopes de Almeida",
  "João Miguel": "Rachel de Queiroz",
  "A paixão segundo G. H.": "Clarice Lispector",
  "Geografia": "Sophia de Mello Breyner Andresen",
  "Balada de amor ao vento": "Paulina Chiziane",
  "Canção para ninar menino grande": "Conceição Evaristo",
  "A visão das plantas": "Djaimilia Pereira de Almeida",
};
