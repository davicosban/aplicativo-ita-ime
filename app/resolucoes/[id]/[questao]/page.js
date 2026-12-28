import Link from "next/link";
import "katex/dist/katex-swap.min.css";
import "../../resolvida.css";
import { Caminho } from "@/components/Caminho";
import { Compartilhar, Vizinhas } from "@/components/Lista";
import { QuestaoResolvida } from "@/components/paginas/QuestaoResolvida";
import { Seta } from "@/components/Seta";
import { materias } from "@/data/materias";
import { provasResolvidas } from "@/data/provasresolvidas";
import { contextoDe, questoesResolvidas, resolvidasDoTopico } from "@/data/questoesresolvidas";
import { topicos } from "@/data/topicos";

// Uma questão por página: para mandar o link, para a busca e para as listas sorteadas.
export const dynamicParams = false;
export const generateStaticParams = () => questoesResolvidas.flatMap((p) => p.questoes.flatMap((g) => g.questoes.map((q) => ({ id: p.id, questao: String(q.n) }))));

const achar = ({ id, questao }) => {
  const p = questoesResolvidas.find((x) => x.id === id);
  const g = p.questoes.find((x) => x.questoes.some((q) => q.n === +questao));
  const q = g.questoes.find((x) => x.n === +questao);
  return { p, q, materia: materias.find((m) => m.slug === g.materia), topico: topicos(g.materia).find((t) => t.slug === q.topico) };
};

export async function generateMetadata({ params }) {
  const { p, q, materia } = achar(await params);
  return { title: `${p.nome}, questão ${q.n}: ${q.assunto}`, description: `Resolução passo a passo da questão ${q.n} do ${p.nome}, 1ª fase, de ${materia.nome}: ${q.assunto.charAt(0).toLowerCase()}${q.assunto.slice(1)}.` };
}

export default async function Questao({ params }) {
  const { p, q, materia, topico } = achar(await params);
  const aqui = `/resolucoes/${p.id}/${q.n}`;
  const parecidas = resolvidasDoTopico(materia.slug, topico.slug).flatMap((x) => x.lista.map((y) => ({ prova: x, q: y }))).filter((x) => x.prova.id !== p.id || x.q.n !== q.n);
  // começa pela seguinte a esta na ordem das provas, para não repetir sempre as mesmas quatro
  const inicio = parecidas.findIndex((x) => questoesResolvidas.findIndex((y) => y.id === x.prova.id) >= questoesResolvidas.indexOf(p) && (x.prova.id !== p.id || x.q.n > q.n));
  const quatro = [...parecidas.slice(Math.max(0, inicio)), ...parecidas.slice(0, Math.max(0, inicio))].slice(0, 4);
  return (
    <>
      <Caminho passos={[["Resoluções", "/resolucoes"], [p.nome, `/resolucoes/${p.id}`], [`Questão ${q.n}`, aqui]]} />
      <div className="pagina resolvida prova-resolvida uma-questao">
        <p className="voltar-assuntos"><Link href={`/resolucoes/${p.id}#q${q.n}`} prefetch={false}><Seta para="esquerda" />{p.nome} inteiro</Link></p>
        <div className="questoes">
          <QuestaoResolvida sozinha q={q} materia={materia.slug} prova={provasResolvidas.find((x) => x.id === p.id)} contexto={contextoDe(p.id, materia.slug, q.n) ?? null} />
        </div>
        <Compartilhar titulo={`${p.nome}, questão ${q.n}`} />
        {quatro.length > 0 && (
          <section className="parecidas" aria-labelledby="t-parecidas">
            <h2 id="t-parecidas">Mais de {topico.titulo}</h2>
            <ul>{quatro.map((x) => <li key={`${x.prova.id}-${x.q.n}`}><Link href={`/resolucoes/${x.prova.id}/${x.q.n}`} prefetch={false}>{x.q.assunto}</Link> <small>{x.prova.nome}, questão{"\u00a0"}{x.q.n}</small></li>)}</ul>
            {parecidas.length > 4 && <p><Link href={`/resolucoes/por-assunto/${materia.slug}/${topico.slug}`} prefetch={false}>Ver as {parecidas.length + 1} questões do assunto</Link></p>}
          </section>
        )}
        <Vizinhas prova={p.id} n={q.n} total={p.questoes.at(-1).questoes.at(-1).n} />
      </div>
    </>
  );
}
