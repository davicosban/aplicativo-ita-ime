import { Topico } from "@/components/paginas/Topico";
import { cartas, novas } from "@/data/cartas";
import { doTopico } from "@/data/descricoes";

export const dynamicParams = false;
export const generateStaticParams = () =>
  novas.flatMap((c) => c.materias.flatMap((m) => c.topicos(m.slug).map((t) => ({ carta: c.id, materia: m.slug, topico: t.slug }))));

export async function generateMetadata({ params }) {
  const { carta = "ita", materia, topico } = await params;
  const m = cartas[carta]?.materias.find((x) => x.slug === materia);
  const t = m && cartas[carta].topicos(materia).find((x) => x.slug === topico);
  return doTopico(cartas[carta], m, t) ?? {};
}

export default async function Pagina({ params }) {
  const { carta = "ita", materia, topico } = await params;
  return <Topico carta={cartas[carta]} slug={materia} topico={topico} />;
}
