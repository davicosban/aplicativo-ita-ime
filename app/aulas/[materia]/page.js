import Link from "next/link";
import { notFound } from "next/navigation";
import { materias } from "@/data/materias";
import { auloes } from "@/data/auloes";
import { graus, topicos } from "@/data/topicos";
import { Progresso } from "@/components/Visto";
import { Faixa } from "@/components/Faixa";
import { Nivel } from "@/components/Nivel";
import { Seta } from "@/components/Seta";

export const dynamicParams = false;
export const generateStaticParams = () => materias.map((m) => ({ materia: m.slug }));

const achar = async (params) => {
  const { materia } = await params;
  return materias.find((m) => m.slug === materia);
};

export async function generateMetadata({ params }) {
  return { title: (await achar(params))?.nome };
}

export default async function Materia({ params }) {
  const materia = await achar(params);
  if (!materia) notFound();

  const quantos = (t, g) => [...t.playlists, ...t.videos].filter((v) => v.grau === g.id).length;

  return (
    <>
      <Faixa
        x={materia.x}
        y={materia.y}
        titulo={materia.nome}
        volta={<Link href="/aulas" className="volta"><Seta para="esquerda" />Aulas</Link>}
      />
      <div className="pagina">
        <dl className="legenda">
          {graus.map((g) => (
            <div key={g.id}>
              <dt><Nivel id={g.id} />{g.nome}</dt>
              <dd>{g.descricao}</dd>
            </div>
          ))}
        </dl>
        <table className="tabela">
          <caption className="oculto">Quantidade de aulas e playlists de cada tópico, por nível</caption>
          <thead>
            <tr>
              <th scope="col">Tópico</th>
              {graus.map((g) => (
                <th key={g.id} scope="col"><Nivel id={g.id} /><span>{g.nome}</span></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {topicos(materia.slug).map((t) => (
              <tr key={t.slug}>
                <th scope="row">
                  <Link href={`/aulas/${materia.slug}/${t.slug}`}>{t.titulo}</Link>
                  <Progresso ids={[...t.videos, ...t.playlists].map((v) => v.id)} />
                </th>
                {graus.map((g) => {
                  const n = quantos(t, g);
                  return <td key={g.id}>{n || <span className="sem"><span className="oculto">nenhuma</span></span>}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="acoes">
          <Link href={`/aulas/auloes#${materia.slug}`} className="botao secundario">Ver {auloes[materia.slug].length} aulões de {materia.nome}</Link>
        </p>
      </div>
    </>
  );
}
