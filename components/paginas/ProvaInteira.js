import Link from "next/link";
import { AbasResolucoes } from "@/components/AbasResolucoes";
import { AcheiErro } from "@/components/AcheiErro";
import { Cena } from "@/components/Cena";
import { Alternativas, Numeros } from "@/components/ProvaResolvida";
import { Bloco, Figura, Texto } from "@/components/Resolucao";
import { materias } from "@/data/materias";
import { provasResolvidas } from "@/data/provasresolvidas";
import { topicos } from "@/data/topicos";

const nome = (slug) => materias.find((m) => m.slug === slug).nome;
const comprida = (a) => (a.includes("$") ? a.length > 60 : a.length > 22);

function Questao({ q, materia, prova }) {
  const topico = topicos(materia).find((t) => t.slug === q.topico);
  if (!topico) throw new Error(`Questão ${q.n}: não existe o tópico ${q.topico} em ${materia}`);
  const caderno = `/aulas/erros?${new URLSearchParams({ origem: `${prova.nome}, questão ${q.n}`, materia, topico: q.topico })}`;
  return (
    <li id={`q${q.n}`}>
      {q.texto && <p className="contexto">{q.texto}</p>}
      <h3>Questão {q.n} <small>{q.assunto}</small></h3>
      <p><Texto t={q.enunciado} /></p>
      {q.figura && <Figura nome={q.figura} />}
      {q.itens && <ol className="itens" data-tipo={q.tipo ?? "romanos"}>{q.itens.map((t) => <li key={t}><span><Texto t={t} /></span></li>)}</ol>}
      <Alternativas prova={prova.id} n={q.n} letra={q.letra} longas={q.alternativas.some(comprida)} caderno={caderno}>
        {q.alternativas.map((a) => <span key={a}><Texto t={a} /></span>)}
      </Alternativas>
      {q.nota && <p className="obs-prova">{q.nota}</p>}
      <details>
        <summary>Ver a resolução<span className="oculto"> da questão {q.n}</span></summary>
        <div className="solucao">
          {q.blocos.map((b, i) => <Bloco key={i} b={b} />)}
          <p className="letra">{q.letra ? <>Alternativa <b>{q.letra}</b></> : "Questão anulada"}</p>
          {q.aviso && <p className="obs-prova">{q.aviso}</p>}
          <p className="depois">
            <Link href={`/aulas/${materia}/${q.topico}`}>Aulas de {topico.titulo}</Link>
            {q.pagina && <Link href={`/resolucoes/${q.pagina}`}>Ver mais detalhada</Link>}
            <AcheiErro sobre={`a questão ${q.n} de ${nome(materia)}, ${prova.nome}`} />
          </p>
        </div>
      </details>
    </li>
  );
}

export function ProvaInteira({ id, titulo, questoes, children }) {
  const prova = provasResolvidas.find((p) => p.id === id);
  const todas = questoes.flatMap((g) => g.questoes);
  // a letra do placar e a da resolução vêm de arquivos diferentes
  const letras = todas.map((q) => q.letra ?? "*").join("");
  if (letras !== prova.gabarito || todas.some((q, i) => q.n !== i + 1)) throw new Error(`${id}: as resoluções não batem com o gabarito`);
  return (
    <>
      <Cena tipo="horas" destaque={String(todas.length)} titulo={titulo}>
        <p>1ª fase inteira: {questoes.map((g) => nome(g.materia)).join(", ").replace(/, ([^,]+)$/, " e $1")}. Tente resolver antes de abrir a resposta.</p>
      </Cena>
      <div className="pagina resolvida prova-resolvida">
        <AbasResolucoes aqui={`/resolucoes/${id}`} />
        <p className="aviso-prova">{children}</p>
        <Numeros prova={id} topicos={questoes.flatMap((g) => g.questoes.map((q) => [g.materia, q.topico, topicos(g.materia).find((t) => t.slug === q.topico)?.titulo]))} />
        {questoes.map(({ materia, questoes: lista }) => (
          <section key={materia} id={materia}>
            <h2>{nome(materia)}</h2>
            <ol className="questoes">{lista.map((q) => <Questao key={q.n} q={q} materia={materia} prova={prova} />)}</ol>
          </section>
        ))}
      </div>
    </>
  );
}
