import Link from "next/link";
import "katex/dist/katex-swap.min.css";
import "../../../resolvida.css";
import { AbasResolucoes } from "@/components/AbasResolucoes";
import { Caminho } from "@/components/Caminho";
import { Cena } from "@/components/Cena";
import { QuestaoResolvida } from "@/components/paginas/QuestaoResolvida";
import { PlacarAssunto } from "@/components/ProvaResolvida";
import { Seta } from "@/components/Seta";
import { provasResolvidas } from "@/data/provasresolvidas";
import { assuntosQueCairam, contextoDe } from "@/data/questoesresolvidas";

const materias = assuntosQueCairam();
const achar = ({ materia, topico }) => {
  const m = materias.find((x) => x.slug === materia);
  return { m, t: m.assuntos.find((x) => x.slug === topico) };
};
const quantas = (n) => (n === 1 ? "1 questão" : `${n} questões`);

export const dynamicParams = false;
export const generateStaticParams = () => materias.flatMap((m) => m.assuntos.map((t) => ({ materia: m.slug, topico: t.slug })));

export async function generateMetadata({ params }) {
  const { m, t } = achar(await params);
  return { title: `${t.titulo}: questões do ITA e do IME resolvidas`, description: `${quantas(t.quantas)} de ${t.titulo}, em ${m.nome}, de provas do ITA e do IME, com a resolução de cada uma.` };
}

export default async function Assunto({ params }) {
  const { m, t } = achar(await params);
  const aqui = `/resolucoes/por-assunto/${m.slug}/${t.slug}`;
  return (
    <>
      <Caminho passos={[["Resoluções", "/resolucoes"], ["Por assunto", "/resolucoes/por-assunto"], [t.titulo, aqui]]} />
      <Cena tipo="horas" destaque={String(t.quantas)} titulo={t.titulo}>
        <p>{t.quantas === 1 ? "A questão" : `As ${t.quantas} questões`} de {m.nome} sobre este assunto nas provas que o site já resolveu.</p>
      </Cena>
      <div className="pagina resolvida prova-resolvida">
        <AbasResolucoes aqui="/resolucoes/por-assunto" />
        <p className="voltar-assuntos"><Link href={`/resolucoes/por-assunto#${m.slug}`}><Seta para="esquerda" />Outros assuntos de {m.nome}</Link><Link href={`/aulas/${m.slug}/${t.slug}`}>Aulas de {t.titulo}</Link></p>
        <PlacarAssunto questoes={t.provas.map((p) => [p.id, p.nome.replace(/\d+-/, ""), p.lista.map((q) => q.n)])} />
        <h2 className="oculto">Questões</h2>
        <ol className="questoes">
          {t.provas.flatMap((p) => {
            const prova = provasResolvidas.find((x) => x.id === p.id);
            return p.lista.map((q, i) => {
              const contexto = contextoDe(p.id, m.slug, q.n);
              // o texto de apoio aparece uma vez para as questões seguidas que dependem dele
              return <QuestaoResolvida key={`${p.id}-${q.n}`} solta q={q} materia={m.slug} prova={prova} contexto={i && contexto === contextoDe(p.id, m.slug, p.lista[i - 1].n) ? null : contexto ?? null} />;
            });
          })}
        </ol>
      </div>
    </>
  );
}
