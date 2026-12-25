import { Materia } from "@/components/paginas/Materia";
import { cartas } from "@/data/cartas";

const carta = cartas.ita;
export const dynamicParams = false;
export const generateStaticParams = () => carta.materias.map((m) => ({ materia: m.slug }));

export async function generateMetadata({ params }) {
  const { materia } = await params;
  return { title: carta.materias.find((m) => m.slug === materia)?.nome };
}

export default async function Pagina({ params }) {
  return <Materia carta={carta} slug={(await params).materia} />;
}
