// Treino de redação do Enem. Temas da aplicação regular, como a imprensa publicou em cada ano.
export const temRedacao = (c) => c.id === "enem";
export const temas = [
  [2026, "A valorização do Sistema Único de Saúde (SUS) como direito universal"],
  [2025, "Perspectivas acerca do envelhecimento na sociedade brasileira"],
  [2024, "Desafios para a valorização da herança africana no Brasil"],
  [2023, "Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil"],
  [2022, "Desafios para a valorização de comunidades e povos tradicionais no Brasil"],
  [2021, "Invisibilidade e registro civil: garantia de acesso à cidadania no Brasil"],
  [2020, "O estigma associado às doenças mentais na sociedade brasileira"],
  [2019, "Democratização do acesso ao cinema no Brasil"],
  [2018, "Manipulação do comportamento do usuário pelo controle de dados na internet"],
  [2017, "Desafios para a formação educacional de surdos no Brasil"],
  [2016, "Caminhos para combater a intolerância religiosa no Brasil"],
  [2015, "A persistência da violência contra a mulher na sociedade brasileira"],
  [2014, "Publicidade infantil em questão no Brasil"],
  [2013, "Efeitos da implantação da Lei Seca no Brasil"],
  [2012, "O movimento imigratório para o Brasil no século XXI"],
  [2011, "Viver em rede no século XXI: os limites entre o público e o privado"],
  [2010, "O trabalho na construção da dignidade humana"],
];
export const temaDe = (ano) => temas.find(([a]) => a === ano)?.[1];

// as cinco competências, com as nossas palavras, o que olhar em cada uma e onde estudar
export const competencias = [
  { nome: "Norma-padrão", olhar: "Há erros de acento, crase, vírgula ou concordância? Alguma frase ficou truncada?" },
  { nome: "Tema e tipo de texto", olhar: "O tema aparece inteiro na introdução? Há um repertório de fora dos textos de apoio, ligado ao argumento?", aula: ["Desenvolvimento e repertório", "desenvolvimento-e-repertorio"] },
  { nome: "Defesa do ponto de vista", olhar: "A tese está clara? Cada parágrafo defende uma ideia dela e explica o porquê?", aula: ["Introdução e tese", "introducao-e-tese"] },
  { nome: "Coesão", olhar: "Há conectivos dentro dos parágrafos e entre eles, sem repetir sempre os mesmos?", aula: ["Conectivos", "conectivos"] },
  { nome: "Proposta de intervenção", olhar: "Diz quem faz, o quê, como e para quê, com um detalhe a mais, e respeita os direitos humanos?", aula: ["Proposta de intervenção", "proposta-de-intervencao"] },
];
export const pontos = [0, 40, 80, 120, 160, 200];
export const somar = (notas) => notas.reduce((a, b) => a + b, 0);
export const palavras = (t) => t.match(/\S*[\p{L}\p{N}]\S*/gu)?.length ?? 0;
export const paragrafos = (t) => t.split("\n").filter((l) => l.trim()).length;

// Guardado no navegador: { tema, texto, feitas: [{ dia, tema, texto, notas }] }. Pode ter sido mexido: confere antes de usar.
export const limiteDoTexto = 6000;
const textoBom = (t) => typeof t === "string" && t.length <= limiteDoTexto;
const boa = (r) => !!r && Number.isInteger(r.dia) && r.dia > 0 && r.dia <= 1e14 && !!temaDe(r.tema) && textoBom(r.texto) && !!r.texto.trim()
  && Array.isArray(r.notas) && r.notas.length === 5 && r.notas.every((n) => pontos.includes(n));
export function redacoesValidas(o) {
  const g = o && typeof o === "object" ? o : {};
  return {
    tema: temaDe(g.tema) ? g.tema : temas[0][0],
    texto: textoBom(g.texto) ? g.texto : "",
    feitas: Array.isArray(g.feitas) ? g.feitas.filter(boa).map(({ dia, tema, texto, notas }) => ({ dia, tema, texto, notas })) : [],
  };
}
// o rascunho deste aparelho fica; se estiver vazio, vem o da cópia
export function juntarRedacoes(a, b) {
  const { tema, texto } = a.texto.trim() || !b.texto.trim() ? a : b;
  return { tema, texto, feitas: [...new Map([...b.feitas, ...a.feitas].map((r) => [r.dia, r])).values()].sort((x, y) => x.dia - y.dia) };
}
