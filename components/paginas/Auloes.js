import Link from "next/link";
import { Faixa } from "@/components/Faixa";
import { Nivel } from "@/components/Nivel";
import { Progresso } from "@/components/Visto";
import { Seta } from "@/components/Seta";
import { Videos } from "@/components/Videos";
import { emOrdem } from "@/data/preferidos";

export function Auloes({ carta }) {
  const { base, auloes, graus } = carta;
  const secoes = [...carta.materias, { slug: "geral", nome: "Várias matérias" }].filter((m) => auloes[m.slug]?.length);

  return (
    <>
      <Faixa carta={carta} x={1420} y={5100} titulo="Aulões" volta={<Link href={`${base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Aulas de 2 horas ou mais, para ver a matéria quase toda de uma vez.</p>
        <Progresso ids={Object.values(auloes).flat().map((v) => v.id)} />
      </Faixa>
      <div className="pagina longa">
        <nav aria-label="Matérias">
          <ul className="niveis">
            {secoes.map((m) => <li key={m.slug}><a href={`#${m.slug}`}>{m.nome}</a></li>)}
          </ul>
        </nav>
        {secoes.map((m) => (
          <section key={m.slug} id={m.slug} className="aula">
            <h2>{m.nome}</h2>
            {graus.map((g) => {
              const itens = emOrdem(auloes[m.slug].filter((v) => v.grau === g.id));
              return itens.length > 0 && (
                <div key={g.id}>
                  <h3><Nivel id={g.id} carta={carta} />{g.nome}</h3>
                  <Videos itens={itens} />
                </div>
              );
            })}
          </section>
        ))}
      </div>
    </>
  );
}
