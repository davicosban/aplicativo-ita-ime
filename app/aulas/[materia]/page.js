import { Materia } from "@/components/paginas/Materia";
import { cartas } from "@/data/cartas";
import { daMateria } from "@/data/descricoes";

const carta = cartas.ita;
export const dynamicParams = false;
export const generateStaticParams = () => carta.materias.map((m) => ({ materia: m.slug }));

export async function generateMetadata({ params }) {
  const { materia } = await params;
  return daMateria(carta, carta.materias.find((m) => m.slug === materia)) ?? {};
}

export default async function Pagina({ params }) {
  return <Materia carta={carta} slug={(await params).materia} />;
}
