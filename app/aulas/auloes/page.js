import Link from "next/link";
import { materias } from "@/data/materias";
import { auloes } from "@/data/auloes";
import { graus } from "@/data/topicos";
import { Faixa } from "@/components/Faixa";
import { Nivel } from "@/components/Nivel";
import { Progresso } from "@/components/Visto";
import { Seta } from "@/components/Seta";
import { Videos } from "@/components/Videos";

export const metadata = { title: "Aulões" };

const secoes = [...materias, { slug: "geral", nome: "Várias matérias" }];

export default function Auloes() {
  return (
    <>
      <Faixa x={1420} y={5100} titulo="Aulões" volta={<Link href="/aulas" className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Aulas de 2 horas ou mais, para ver a matéria quase toda de uma vez.</p>
        <Progresso ids={Object.values(auloes).flat().map((v) => v.id)} />
      </Faixa>
      <div className="pagina">
        <nav aria-label="Matérias">
          <ul className="niveis">
            {secoes.map((m) => <li key={m.slug}><a href={`#${m.slug}`}>{m.nome}</a></li>)}
          </ul>
        </nav>
        {secoes.map((m) => (
          <section key={m.slug} id={m.slug} className="aula">
            <h2>{m.nome}</h2>
            {graus.map((g) => {
              const itens = auloes[m.slug].filter((v) => v.grau === g.id);
              return itens.length > 0 && (
                <div key={g.id}>
                  <h3><Nivel id={g.id} />{g.nome}</h3>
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
