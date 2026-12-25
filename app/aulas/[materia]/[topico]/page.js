import Link from "next/link";
import { notFound } from "next/navigation";
import { materias } from "@/data/materias";
import { graus, topicos } from "@/data/topicos";
import { capas } from "@/data/capas";
import { Progresso, Visto } from "@/components/Visto";
import { Faixa } from "@/components/Faixa";
import { Nivel } from "@/components/Nivel";
import { Seta } from "@/components/Seta";
import { Video } from "@/components/Video";

export const dynamicParams = false;
export const generateStaticParams = () =>
  materias.flatMap((m) => topicos(m.slug).map((t) => ({ materia: m.slug, topico: t.slug })));

const achar = async (params) => {
  const { materia, topico } = await params;
  const m = materias.find((x) => x.slug === materia);
  return { materia: m, topico: m && topicos(m.slug).find((t) => t.slug === topico) };
};

export async function generateMetadata({ params }) {
  const { materia, topico } = await achar(params);
  return { title: topico && `${topico.titulo} (${materia.nome})` };
}

export default async function Topico({ params }) {
  const { materia, topico } = await achar(params);
  if (!topico) notFound();
  const niveis = graus
    .map((g) => ({
      ...g,
      grupos: [
        { titulo: "Aulas avulsas", itens: topico.videos.filter((v) => v.grau === g.id) },
        { titulo: "Playlists", itens: topico.playlists.filter((v) => v.grau === g.id), lista: true },
      ].filter((x) => x.itens.length),
    }))
    .filter((g) => g.grupos.length);

  const lista = topicos(materia.slug);
  const i = lista.findIndex((t) => t.slug === topico.slug);
  const vizinhos = [
    { t: lista[i - 1], para: "esquerda", rotulo: "Tópico anterior" },
    { t: lista[i + 1], para: "direita", rotulo: "Próximo tópico" },
  ].filter((v) => v.t);

  return (
    <>
      <Faixa
        x={materia.x}
        y={materia.y}
        titulo={topico.titulo}
        volta={<Link href={`/aulas/${materia.slug}`} className="volta"><Seta para="esquerda" />{materia.nome}</Link>}
      >
        <Progresso ids={[...topico.videos, ...topico.playlists].map((v) => v.id)} />
      </Faixa>
      <div className="pagina larga">
        <nav aria-label="Níveis">
          <ul className="niveis">
            {niveis.map((g) => (
              <li key={g.id}><a href={`#${g.id}`}><Nivel id={g.id} />{g.nome}</a></li>
            ))}
          </ul>
        </nav>
        {niveis.map((g) => (
          <section key={g.id} id={g.id} className="aula">
            <h2><Nivel id={g.id} />{g.nome}</h2>
            <p>{g.descricao}</p>
            {g.grupos.map((grupo) => (
              <div key={grupo.titulo}>
                <h3>{grupo.titulo}</h3>
                <div className="videos">
                  {grupo.itens.map((v) => (
                    <figure key={v.id}>
                      <Video id={v.id} lista={grupo.lista} capa={grupo.lista ? capas[v.id] : v.id} titulo={`${v.nome ?? topico.titulo}, ${v.canal}`} />
                      <figcaption>
                        <strong>{v.nome ?? topico.titulo}</strong>
                        <span>{v.canal}{v.min && `, ${v.min} min`}</span>
                      </figcaption>
                      <Visto id={v.id} rotulo={v.nome ?? v.canal} />
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </section>
        ))}
        <nav className="vizinhos" aria-label="Outros tópicos">
          {vizinhos.map(({ t, para, rotulo }) => (
            <Link key={para} href={`/aulas/${materia.slug}/${t.slug}`} data-para={para}>
              <Seta para={para} />
              <span>{rotulo}<strong>{t.titulo}</strong></span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
