import "katex/dist/katex-swap.min.css";
import "../resolvida.css";
import Link from "next/link";
import { AbasResolucoes } from "@/components/AbasResolucoes";
import { AcheiErro } from "@/components/AcheiErro";
import { Cena } from "@/components/Cena";
import { Bloco, Texto } from "@/components/Resolucao";
import { ita2027 } from "@/data/ita2027";
import { materias } from "@/data/materias";
import { provas, site } from "@/data/provas";

export const metadata = { title: "Resolução ITA 2027, 1ª fase", description: "As 48 questões da 1ª fase do ITA 2027 resolvidas: Matemática, Física, Química e Inglês." };

const nome = (slug) => materias.find((m) => m.slug === slug).nome;
const prova = provas.find((p) => p.ano === 2027);

function Questao({ q, materia }) {
  return (
    <li id={`q${q.n}`}>
      {q.texto && <p className="contexto">{q.texto}</p>}
      <h3>Questão {q.n} <small>{q.assunto}</small></h3>
      <p><Texto t={q.enunciado} /></p>
      {q.itens && <ol className="itens" data-tipo={q.tipo ?? "romanos"}>{q.itens.map((t) => <li key={t}><span><Texto t={t} /></span></li>)}</ol>}
      <ol className={`alternativas${q.alternativas.some((a) => (a.includes("$") ? a.length > 60 : a.length > 22)) ? " longas" : ""}`}>{q.alternativas.map((a) => <li key={a}><span><Texto t={a} /></span></li>)}</ol>
      {q.nota && <p className="obs-prova">{q.nota}</p>}
      <details>
        <summary>Ver a resolução<span className="oculto"> da questão {q.n}</span></summary>
        <div className="solucao">
          {q.blocos.map((b, i) => <Bloco key={i} b={b} />)}
          <p className="letra">{q.letra ? <>Alternativa <b>{q.letra}</b></> : "Questão anulada"}</p>
          {q.pagina && <p><Link href={`/resolucoes/${q.pagina}`}>Ver esta questão mais detalhada</Link></p>}
          <p><AcheiErro className="visto" sobre={`a questão ${q.n} de ${materia}, ITA 2027, 1ª fase`} /></p>
        </div>
      </details>
    </li>
  );
}

export default function ResolucaoIta2027() {
  return (
    <>
      <Cena tipo="horas" destaque="48" titulo="Resolução ITA 2027">
        <p>1ª fase inteira: Matemática, Física, Química e Inglês. Tente resolver antes de abrir a resposta.</p>
      </Cena>
      <div className="pagina resolvida prova-resolvida">
        <AbasResolucoes aqui="/resolucoes/ita-2027" />
        <p className="aviso-prova">Os enunciados estão resumidos. Para ver os textos e as figuras originais, abra a <a href={site + prova.provas[0].arquivo}>prova oficial</a>. As letras foram conferidas com o <a href={site + prova.gabaritos[0].arquivo}>gabarito do ITA</a>.</p>
        <nav className="numeros" aria-label="Questões">
          {ita2027.map(({ materia, questoes }) => (
            <div key={materia}>
              <a className="nome" href={`#${materia}`}>{nome(materia)}</a>
              <ul>{questoes.map(({ n }) => <li key={n}><a href={`#q${n}`} aria-label={`Questão ${n}`}>{n}</a></li>)}</ul>
            </div>
          ))}
        </nav>
        {ita2027.map(({ materia, questoes }) => (
          <section key={materia} id={materia}>
            <h2>{nome(materia)}</h2>
            <ol className="questoes">{questoes.map((q) => <Questao key={q.n} q={q} materia={nome(materia)} />)}</ol>
            <Link href={`/aulas/${materia}`} className="botao secundario">Aulas de {nome(materia)}</Link>
          </section>
        ))}
      </div>
    </>
  );
}
