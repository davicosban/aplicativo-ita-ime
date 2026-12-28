import "katex/dist/katex-swap.min.css";
import "../resolvida.css";
import Link from "next/link";
import { AcheiErro } from "@/components/AcheiErro";
import { Cena } from "@/components/Cena";
import { figuras } from "@/components/FigurasResolvidas";
import { Formula } from "@/components/Formula";
import { Imprimir } from "@/components/Imprimir";
import { Seta } from "@/components/Seta";
import { materias } from "@/data/materias";
import { resolucoes } from "@/data/resolucoes";
import { resolvidas } from "@/data/resolvidas";

export const dynamicParams = false;
export const generateStaticParams = () => resolucoes.filter((r) => r.publicada && r.gratis && resolvidas[r.id]).map(({ id }) => ({ id }));

const achar = (id) => resolucoes.find((r) => r.id === id);
const nomeDe = (r) => `${r.questao.replace(" ", "\u00a0")} do ${r.vestibular} ${r.ano}`;

export async function generateMetadata({ params }) {
  const r = achar((await params).id);
  return { title: `Resolução: ${nomeDe(r)}`, description: `Resolução passo a passo da ${r.questao.toLowerCase()} de ${materias.find((m) => m.slug === r.materia).nome}, ${r.vestibular} ${r.ano}, ${r.fase}.` };
}

// a fórmula fica junto da pontuação que vem depois dela
const Texto = ({ t }) => t.split(/(\$[^$]+\$[,.:;?)]?)/).map((parte, i) => (i % 2 ? <span key={i} className="junto"><Formula tex={parte.split("$")[1]} />{parte.split("$")[2]}</span> : parte));

const Figura = ({ nome }) => { const Desenho = figuras[nome]; return <Desenho />; };

function Bloco({ b }) {
  if (typeof b === "string") return <p><Texto t={b} /></p>;
  if (b.tex) return <p className="passo"><Formula tex={b.tex} /></p>;
  if (b.figura) return <Figura nome={b.figura} />;
  return <dl className="resposta-final">{b.resposta.map(([caso, texto]) => <div key={caso}><dt><Formula tex={caso} /></dt>{texto && <dd><Texto t={texto} /></dd>}</div>)}</dl>;
}

export default async function Resolucao({ params }) {
  const r = achar((await params).id), q = resolvidas[r.id];
  const materia = materias.find((m) => m.slug === r.materia);
  return (
    <>
      <Cena tipo="passos" destaque={[<Formula key="resposta" tex={q.destaque ?? q.resposta.tex} />]} titulo={nomeDe(r)} volta={<Link href="/resolucoes" className="volta"><Seta para="esquerda" />Resoluções</Link>}>
        <p>{materia.nome}, {r.fase}.</p>
      </Cena>
      <div className="pagina resolvida">
        <section>
          <h2>Enunciado, resumido</h2>
          <p><Texto t={q.enunciado} /></p>
          {q.itens && <ol className="itens">{q.itens.map((t) => <li key={t}><span><Texto t={t} /></span></li>)}</ol>}
          {q.figura && <Figura nome={q.figura} />}
          {q.alternativas && <ol className="alternativas">{q.alternativas.map((a) => <li key={a}><Formula tex={a} /></li>)}</ol>}
        </section>
        {q.passos.map((p) => (
          <section key={p.titulo}>
            <h2>{p.titulo}</h2>
            {p.blocos.map((b, i) => <Bloco key={i} b={b} />)}
          </section>
        ))}
        {q.resposta && (
          <section>
            <h2>Resposta</h2>
            <p className="resposta-final"><Formula tex={q.resposta.tex} /><strong>Alternativa {q.resposta.letra}</strong></p>
          </section>
        )}
        {q.fim && (
          <section>
            <h2>{q.fim[0]}</h2>
            <p><Texto t={q.fim[1]} /></p>
          </section>
        )}
        <div className="acoes">
          <Link href={`/aulas/${materia.slug}`} className="botao">Aulas de {materia.nome}</Link>
          <Imprimir />
          <AcheiErro className="visto" sobre={`a resolução da ${nomeDe(r)}`} />
        </div>
      </div>
    </>
  );
}
