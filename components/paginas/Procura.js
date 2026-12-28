import { simulacoesDe } from "@/data/ensaios";
import { Cena } from "@/components/Cena";
import { Busca } from "@/components/Busca";
import { baralhosDe } from "@/data/baralhos";
import { formulasDe } from "@/data/formulas";
import { temBiologia, temGeografia } from "@/data/pratica";
import { areasBiologia } from "@/data/problemasbiologia";
import { areas, daCarta } from "@/data/problemas";
import { areasMatematica } from "@/data/problemasmatematica";
import { areasGeografia } from "@/data/problemasgeografia";
import { areasHistoria } from "@/data/problemashistoria";
import { areasIngles, areasPortugues } from "@/data/problemaslinguas";
import { areasQuimica } from "@/data/problemasquimica";
import { temRedacao } from "@/data/redacao";
import { temConicas } from "@/data/conicas";
import { assuntosDasProvas, assuntosQueCairam, questoesResolvidas } from "@/data/questoesresolvidas";
import { temTempo } from "@/data/tempo";

export function Procura({ carta }) {
  const { base, auloes, materias } = carta;
  const { titulos } = assuntosDasProvas();
  const nome = (v) => [v.nome, v.canal].filter(Boolean).join(", ");
  const indice = [
    ...materias.flatMap((m) => carta.topicos(m.slug).map((t) => ({
      href: `${base}/aulas/${m.slug}/${t.slug}`,
      titulo: t.titulo,
      materia: m.nome,
      aulas: [...t.videos, ...t.playlists].map((v) => [v.id, nome(v)]),
    }))),
    ...materias.filter((m) => auloes[m.slug]?.length).map((m) => ({
      href: `${base}/aulas/auloes#${m.slug}`,
      titulo: `Aulões de ${m.nome}`,
      materia: m.nome,
      aulas: auloes[m.slug].map((v) => [v.id, nome(v)]),
    })),
    // só aparecem no resultado, não no sumário
    ...formulasDe(carta).flatMap((m) => m.temas.map((t) => ({
      href: `${base}/aulas/formulas/${m.slug}#${t.id}`,
      titulo: `Fórmulas: ${t.titulo}`,
      materia: m.nome,
      aulas: [],
      extra: true,
    }))),
    ...(carta.id === "ita" ? [{ href: "/resolucoes/erradas", titulo: "Questões que errei: refazer as questões de prova", materia: "", aulas: [], extra: true }, { href: "/resolucoes/por-assunto", titulo: "O que caiu, por assunto: questões do ITA e do IME", materia: "", aulas: [], extra: true }] : []),
    ...(carta.id === "ita" ? assuntosQueCairam().flatMap((m) => m.assuntos.map((t) => ({ href: `/resolucoes/por-assunto/${m.slug}/${t.slug}`, titulo: `Questões de prova: ${t.titulo}`, materia: m.nome, aulas: [], extra: true }))) : []),
    ...(carta.id === "ita" ? questoesResolvidas.flatMap(({ id, nome: prova, questoes }) => [
      { href: `/resolucoes/${id}`, titulo: `Prova resolvida: ${prova}`, materia: "", aulas: [], extra: true },
      ...questoes.flatMap((g) => g.questoes.map((q) => ({ href: `/resolucoes/${id}#q${q.n}`, titulo: `${prova}, questão ${q.n}: ${q.assunto}`, materia: materias.find((m) => m.slug === g.materia).nome, aulas: [], extra: true, topico: titulos[`${g.materia}/${q.topico}`][0] }))),
    ]) : []),
    { href: `${base}/aulas/formulas/tabela-periodica`, titulo: "Tabela periódica: massas, eletronegatividade e famílias dos elementos", materia: "Química", aulas: [], extra: true },
    ...simulacoesDe(carta).flatMap((s) => s.novas.map((e) => ({ href: `${base}/aulas/simulacoes/${s.materia.slug}#${e.id}`, titulo: `Simulação: ${e.nome}`, materia: s.materia.nome, aulas: [], extra: true }))),
    { href: `${base}/aulas/simulacoes`, titulo: "Simulações de todas as matérias", materia: "", aulas: [], extra: true },
    { href: `${base}/aulas/formulas/simulacoes#lancamento`, titulo: "Simulação de lançamento oblíquo", materia: "Física", aulas: [], extra: true },
    { href: `${base}/aulas/formulas/simulacoes#gases`, titulo: "Simulação de transformações gasosas: trabalho, calor e energia", materia: "Física", aulas: [], extra: true },
    { href: `${base}/aulas/formulas/simulacoes#ondas`, titulo: "Simulação de ondas estacionárias em cordas e tubos", materia: "Física", aulas: [], extra: true },
    { href: `${base}/aulas/formulas/simulacoes#circuito`, titulo: "Simulação de circuito com resistores em série e em paralelo", materia: "Física", aulas: [], extra: true },
    ...(temBiologia(carta) ? [{ href: `${base}/aulas/cruzamentos`, titulo: "Quadro de cruzamentos: Punnett, sangue ABO e daltonismo", materia: "Biologia", aulas: [], extra: true }] : []),
    { href: `${base}/aulas/formulas/circulo-trigonometrico`, titulo: "Círculo trigonométrico: seno, cosseno e tangente", materia: "Matemática", aulas: [], extra: true },
    ...(temConicas(carta) ? [{ href: `${base}/aulas/formulas/conicas`, titulo: "Cônicas: elipse, hipérbole e parábola", materia: "Matemática", aulas: [], extra: true }] : []),
    { href: `${base}/aulas/formulas/titulacao`, titulo: "Curva de titulação: pH, equivalência e indicador", materia: "Química", aulas: [], extra: true },
    { href: `${base}/aulas/formulas/simulacoes#optica`, titulo: "Simulação de lentes e espelhos", materia: "Física", aulas: [], extra: true },
    { href: `${base}/aulas/formulas/graficos`, titulo: "Gráficos de funções: escrever qualquer função, parábola, reta, módulo, exponencial, logaritmo e seno", materia: "Matemática", aulas: [], extra: true },
    { href: `${base}/aulas/formulas/unidades`, titulo: "Unidades e constantes: conversor, constantes e prefixos", materia: "Física", aulas: [], extra: true },
    { href: `${base}/aulas/fichas`, titulo: "Flashcards com revisão espaçada", materia: "", aulas: [], extra: true },
    { href: `${base}/aulas/desafio-do-dia`, titulo: "Desafio do dia: dez problemas misturados, iguais para todos", materia: "Treino", aulas: [], extra: true },
    { href: `${base}/aulas/balanceamento`, titulo: "Balanceamento de equações: tentativa, oxirredução e iônicas", materia: "Química", aulas: [], extra: true },
    ...[["matematica", "Matemática", areasMatematica], ["fisica", "Física", areas], ["quimica", "Química", areasQuimica], ...(temBiologia(carta) ? [["biologia", "Biologia", areasBiologia]] : []), ...(temGeografia(carta) ? [["geografia", "Geografia", areasGeografia]] : [])].flatMap(([slug, materia, lista]) => [
      { href: `${base}/aulas/treino-de-${slug}`, titulo: `Treino de ${materia}: problemas curtos com números sorteados`, materia, aulas: [], extra: true },
      ...daCarta(lista, carta.id).map((a) => ({ href: `${base}/aulas/treino-de-${slug}#${a.id}`, titulo: `Problemas: ${a.nome}`, materia, aulas: [], extra: true })),
    ]),
    ...[["portugues", "Português", areasPortugues], ["ingles", "Inglês", areasIngles]].flatMap(([slug, materia, lista]) => [
      { href: `${base}/aulas/treino-de-${slug}`, titulo: `Treino de ${materia}: complete a frase e veja a regra`, materia, aulas: [], extra: true },
      ...lista.map((a) => ({ href: `${base}/aulas/treino-de-${slug}#${a.id}`, titulo: `Frases: ${a.nome}`, materia, aulas: [], extra: true })),
    ]),
    ...baralhosDe(carta).map((b) => ({ href: `${base}/aulas/fichas/${b.id}`, titulo: `Flashcards: ${b.nome}`, materia: b.area ?? "", aulas: [], extra: true })),
    ...[["/aulas/hoje", "O que estudar hoje"], ["/aulas/diagnostico", "Diagnóstico: por onde começar"], ["/aulas/progresso", "Meu progresso: aulas assistidas, treinos e simulados"], ["/aulas/estudo", "Relógio de estudo"], ["/aulas/anotacoes", "Anotações das aulas"], ["/aulas/erros", "Caderno de erros"], ["/aulas/plano", "Plano de estudos por semana"], ["/simulado", "Simulado com relógio e cartão-resposta"], ["/provas", "Provas antigas e gabaritos"]]
      .map(([rota, titulo]) => ({ href: base + rota, titulo, materia: "", aulas: [], extra: true })),
    { href: `${base}/aulas/treino-de-contas`, titulo: "Treino de contas sem calculadora: frações, potências, logaritmos e trigonometria", materia: "Matemática", aulas: [], extra: true },
    ...(temRedacao(carta) ? [{ href: `${base}/aulas/treino-de-redacao`, titulo: "Treino de redação com temas do Enem", materia: "Redação", aulas: [], extra: true }] : []),
    ...(temTempo(carta) ? [{ href: `${base}/aulas/treino-de-historia`, titulo: "Treino de História: fatos, ordem e séculos", materia: "História", aulas: [], extra: true }, ...areasHistoria.map((a) => ({ href: `${base}/aulas/treino-de-historia#${a.id}`, titulo: `Perguntas: ${a.nome}`, materia: "História", aulas: [], extra: true })), { href: `${base}/aulas/linha-do-tempo`, titulo: "Linha do tempo de História, com treino de datas", materia: "História", aulas: [], extra: true }] : []),
  ];
  return (
    <>
      <Cena tipo="fina" titulo="Busca" />
      <div className="pagina">
        <Busca indice={indice} />
      </div>
    </>
  );
}
