import { AbasResolucoes } from "@/components/AbasResolucoes";
import { Cena } from "@/components/Cena";
import { BarraProva } from "@/components/ModoProva";
import { Numeros } from "@/components/ProvaResolvida";
import { QuestaoResolvida } from "@/components/paginas/QuestaoResolvida";
import { materias } from "@/data/materias";
import { provas, provasIme, site, siteIme } from "@/data/provas";
import { questoesResolvidas } from "@/data/questoesresolvidas";
import { simulados } from "@/data/simulados";
import { topicos } from "@/data/topicos";

const nome = (slug) => materias.find((m) => m.slug === slug).nome;
const juntar = (nomes) => nomes.join(", ").replace(/, ([^,]+)$/, " e $1");

export const descricaoDaProva = (prova) => ({
  title: `Resolução ${prova.nome}`,
  description: `As ${prova.gabarito.length} questões da 1ª fase do ${prova.vest} ${prova.ano} resolvidas: ${juntar(prova.partes.map(([, n]) => n))}.`,
});

export function ProvaInteira({ prova }) {
  const { id } = prova;
  const { questoes } = questoesResolvidas.find((p) => p.id === id);
  const [endereco, edicoes] = prova.vest === "ITA" ? [site, provas] : [siteIme, provasIme];
  const { provas: [fase1], gabaritos: [gabarito] } = edicoes.find((p) => p.ano === prova.ano);
  const todas = questoes.flatMap((g) => g.questoes);
  // a letra do placar e a da resolução vêm de arquivos diferentes
  const letras = todas.map((q) => q.letra ?? "*").join("");
  if (letras !== prova.gabarito || todas.some((q, i) => q.n !== i + 1)) throw new Error(`${id}: as resoluções não batem com o gabarito`);
  // o mesmo tempo que o simulado usa
  const relogio = simulados.ita[prova.vest].anos.find((a) => a.ano === prova.ano).provas.find((p) => p.id === prova.prova);
  return (
    <>
      <Cena tipo="horas" destaque={String(todas.length)} titulo={`Resolução ${prova.vest} ${prova.ano}`}>
        <p>1ª fase inteira: {juntar(questoes.map((g) => nome(g.materia)))}. Tente resolver antes de abrir a resposta.</p>
      </Cena>
      <div className="pagina resolvida prova-resolvida">
        <AbasResolucoes aqui={`/resolucoes/${id}`} />
        <p className="aviso-prova">
          Os enunciados estão resumidos. Para ver os textos e as figuras originais, abra a <a href={endereco + fase1.arquivo}>prova oficial</a>. As letras foram conferidas com o <a href={endereco + gabarito.arquivo}>gabarito do {prova.vest}</a>.
        </p>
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
