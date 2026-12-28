import Link from "next/link";
import { Cena } from "@/components/Cena";
import { Cabe, Filtro } from "@/components/Filtro";
import { Nivel } from "@/components/Nivel";
import { Progresso } from "@/components/Visto";
import { Seta } from "@/components/Seta";
import { Videos } from "@/components/Videos";
import { emOrdem } from "@/data/preferidos";

export function Auloes({ carta }) {
  const { base, auloes, graus } = carta;
  const secoes = [...carta.materias, { slug: "geral", nome: "Várias matérias" }].filter((m) => auloes[m.slug]?.length);

  const so = (itens) => itens.map(({ id, min }) => ({ id, min }));

  return (
    <>
      <Cena tipo="horas" destaque="2 h+" titulo="Aulões" volta={<Link href={`${base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Aulas de 2 horas ou mais, para ver a matéria quase toda de uma vez.</p>
        <Progresso ids={Object.values(auloes).flat().map((v) => v.id)} />
      </Cena>
      <div className="pagina longa auloes">
        <nav aria-label="Matérias">
          <ul className="niveis">
            {secoes.map((m) => <li key={m.slug}><a href={`#${m.slug}`}>{m.nome}</a></li>)}
          </ul>
        </nav>
        <Filtro itens={so(secoes.flatMap((m) => auloes[m.slug]))}>
        {secoes.map((m) => (
          <Cabe como="section" de={so(auloes[m.slug])} key={m.slug} id={m.slug} className="aula">
            <h2>{m.nome}</h2>
            {graus.map((g) => {
              const itens = emOrdem(auloes[m.slug].filter((v) => v.grau === g.id));
              return itens.length > 0 && (
                <Cabe de={so(itens)} key={g.id}>
                  <h3><Nivel id={g.id} carta={carta} />{g.nome}</h3>
                  <Videos itens={itens} porHoras />
                </Cabe>
              );
            })}
          </Cabe>
        ))}
        </Filtro>
      </div>
    </>
  );
}
