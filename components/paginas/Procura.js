import { Faixa } from "@/components/Faixa";
import { Busca } from "@/components/Busca";
import { formulasDe } from "@/data/formulas";
import { temRedacao } from "@/data/redacao";
import { temTempo } from "@/data/tempo";

export function Procura({ carta }) {
  const { base, auloes, materias } = carta;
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
    { href: `${base}/aulas/formulas/tabela-periodica`, titulo: "Tabela periódica: massas, eletronegatividade e famílias dos elementos", materia: "Química", aulas: [], extra: true },
    { href: `${base}/aulas/formulas/unidades`, titulo: "Unidades e constantes: conversor, constantes e prefixos", materia: "Física", aulas: [], extra: true },
    { href: `${base}/aulas/fichas`, titulo: "Fichas de memória com revisão espaçada", materia: "", aulas: [], extra: true },
    { href: `${base}/aulas/treino-de-matematica`, titulo: "Treino de Matemática: problemas curtos com números sorteados", materia: "Matemática", aulas: [], extra: true },
    { href: `${base}/aulas/treino-de-quimica`, titulo: "Treino de Química: mol, estequiometria, soluções, pH e gases", materia: "Química", aulas: [], extra: true },
    { href: `${base}/aulas/treino-de-fisica`, titulo: "Treino de Física: problemas curtos com números sorteados", materia: "Física", aulas: [], extra: true },
    { href: `${base}/aulas/balanceamento`, titulo: "Balanceamento de equações: tentativa, oxirredução e iônicas", materia: "Química", aulas: [], extra: true },
    { href: `${base}/aulas/treino-de-contas`, titulo: "Treino de contas sem calculadora: frações, potências, logaritmos e trigonometria", materia: "Matemática", aulas: [], extra: true },
    ...(temRedacao(carta) ? [{ href: `${base}/aulas/treino-de-redacao`, titulo: "Treino de redação com temas do Enem", materia: "Redação", aulas: [], extra: true }] : []),
    ...(temTempo(carta) ? [{ href: `${base}/aulas/linha-do-tempo`, titulo: "Linha do tempo de História, com treino de datas", materia: "História", aulas: [], extra: true }] : []),
  ];
  return (
    <>
      <Faixa carta={carta} x={1420} y={5100} titulo="Busca" />
      <div className="pagina">
        <Busca indice={indice} />
      </div>
    </>
  );
}
