import { Topico } from "@/components/paginas/Topico";
import { cartas } from "@/data/cartas";
import { doTopico } from "@/data/descricoes";

const carta = cartas.ita;
export const dynamicParams = false;
export const generateStaticParams = () =>
  carta.materias.flatMap((m) => carta.topicos(m.slug).map((t) => ({ materia: m.slug, topico: t.slug })));

export async function generateMetadata({ params }) {
  const { materia, topico } = await params;
  const m = carta.materias.find((x) => x.slug === materia);
  const t = m && carta.topicos(materia).find((x) => x.slug === topico);
  return doTopico(carta, m, t) ?? {};
}

export default async function Pagina({ params }) {
  const { materia, topico } = await params;
  return <Topico carta={carta} slug={materia} topico={topico} />;
}
