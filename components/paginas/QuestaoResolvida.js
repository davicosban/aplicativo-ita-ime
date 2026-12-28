import Link from "next/link";
import { AcheiErro } from "@/components/AcheiErro";
import { Alternativas } from "@/components/ProvaResolvida";
import { Bloco, Figura, Texto } from "@/components/Resolucao";
import { materias } from "@/data/materias";
import { topicos } from "@/data/topicos";

const nome = (slug) => materias.find((m) => m.slug === slug).nome;
const comprida = (a) => (a.includes("$") ? a.length > 60 : a.length > 22);

// sozinha: a questão tem a página só para ela.
// solta: a questão aparece fora da prova, na página de um assunto. O título diz de que prova ela é.
export function QuestaoResolvida({ q, materia, prova, sozinha, solta = sozinha, contexto = q.texto }) {
  const sigla = prova.nome.split(",")[0];
  const topico = topicos(materia).find((t) => t.slug === q.topico);
  if (!topico) throw new Error(`Questão ${q.n}: não existe o tópico ${q.topico} em ${materia}`);
  const caderno = `/aulas/erros?${new URLSearchParams({ origem: `${prova.nome}, questão ${q.n}`, materia, topico: q.topico })}`;
  const Caixa = sozinha ? "article" : "li", Titulo = sozinha ? "h1" : "h3";
  return (
    <Caixa id={solta ? `${prova.id}-q${q.n}` : `q${q.n}`}>
      {contexto && <p className="contexto"><Texto t={contexto} /></p>}
      <Titulo>{solta ? `${sigla}, questão ${q.n}` : `Questão ${q.n}`} <small>{q.assunto}</small></Titulo>
      <p><Texto t={q.enunciado} /></p>
      {q.figura && <Figura nome={q.figura} />}
      {q.itens && <ol className="itens" data-tipo={q.tipo ?? "romanos"}>{q.itens.map((t) => <li key={t}><span><Texto t={t} /></span></li>)}</ol>}
      <Alternativas prova={prova.id} n={q.n} letra={q.letra} longas={q.alternativas.some(comprida)} caderno={caderno} solta={solta} sozinha={sozinha}>
        {q.alternativas.map((a) => <span key={a}><Texto t={a} /></span>)}
      </Alternativas>
      {q.nota && <p className="obs-prova"><Texto t={q.nota} /></p>}
      <details>
        <summary>Ver a resolução<span className="oculto"> da questão {q.n}{solta && ` do ${sigla}`}</span></summary>
        <div className="solucao">
          {q.blocos.map((b, i) => <Bloco key={i} b={b} />)}
          <p className="letra">{q.letra ? <>Alternativa <b>{q.letra}</b></> : "Questão anulada"}</p>
          {q.aviso && <p className="obs-prova"><Texto t={q.aviso} /></p>}
          <p className="depois">
            {solta && !sozinha ? <Link href={`/resolucoes/${prova.id}#q${q.n}`} prefetch={false}>Ver na prova</Link> : <Link href={`/aulas/${materia}/${q.topico}`} prefetch={sozinha ? undefined : false}>Aulas de {topico.titulo}</Link>}
            {!sozinha && <Link href={`/resolucoes/${prova.id}/${q.n}`} prefetch={false}>Só esta questão</Link>}
            {q.pagina && <Link href={`/resolucoes/${q.pagina}`}>Ver mais detalhada</Link>}
            <AcheiErro sobre={`a questão ${q.n} de ${nome(materia)}, ${prova.nome}`} />
          </p>
        </div>
      </details>
    </Caixa>
  );
}
