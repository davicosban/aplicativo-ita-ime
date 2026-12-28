import Link from "next/link";
import { AbasResolucoes } from "@/components/AbasResolucoes";
import { Cena } from "@/components/Cena";
import { BarraProva } from "@/components/ModoProva";
import { Numeros } from "@/components/ProvaResolvida";
import { QuestaoResolvida } from "@/components/paginas/QuestaoResolvida";
import { materias } from "@/data/materias";
import { provasResolvidas } from "@/data/provasresolvidas";
import { simulados } from "@/data/simulados";
import { topicos } from "@/data/topicos";

const nome = (slug) => materias.find((m) => m.slug === slug).nome;
export function ProvaInteira({ id, titulo, questoes, children }) {
  const prova = provasResolvidas.find((p) => p.id === id);
  const todas = questoes.flatMap((g) => g.questoes);
  // a letra do placar e a da resolução vêm de arquivos diferentes
  const letras = todas.map((q) => q.letra ?? "*").join("");
  if (letras !== prova.gabarito || todas.some((q, i) => q.n !== i + 1)) throw new Error(`${id}: as resoluções não batem com o gabarito`);
  // o mesmo tempo que o simulado usa
  const relogio = simulados.ita[prova.vest].anos.find((a) => a.ano === prova.ano).provas.find((p) => p.id === prova.prova);
  return (
    <>
      <Cena tipo="horas" destaque={String(todas.length)} titulo={titulo}>
        <p>1ª fase inteira: {questoes.map((g) => nome(g.materia)).join(", ").replace(/, ([^,]+)$/, " e $1")}. Tente resolver antes de abrir a resposta.</p>
      </Cena>
      <div className="pagina resolvida prova-resolvida">
        <AbasResolucoes aqui={`/resolucoes/${id}`} />
        <p className="aviso-prova">{children}</p>
        <Numeros prova={id} horas={relogio.horas} nome={relogio.nome} topicos={questoes.flatMap((g) => g.questoes.map((q) => [g.materia, q.topico, topicos(g.materia).find((t) => t.slug === q.topico)?.titulo]))} />
        {questoes.map(({ materia, questoes: lista }) => (
          <section key={materia} id={materia}>
            <h2>{nome(materia)}</h2>
            <ol className="questoes">{lista.map((q) => <QuestaoResolvida key={q.n} q={q} materia={materia} prova={prova} />)}</ol>
          </section>
        ))}
        <BarraProva prova={id} nome={relogio.nome} />
      </div>
    </>
  );
}
