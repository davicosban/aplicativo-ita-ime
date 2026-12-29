import { SimulacoesDaMateria } from "@/components/paginas/Simulacoes";
import { cartas, novas } from "@/data/cartas";
import { descricaoDasSimulacoes } from "@/data/ensaios";

export const dynamicParams = false;
export const generateStaticParams = () => novas.flatMap((c) => c.materias.map((m) => ({ carta: c.id, materia: m.slug })));

export async function generateMetadata({ params }) {
  const { carta = "ita", materia } = await params;
  return cartas[carta] ? descricaoDasSimulacoes(cartas[carta], materia) : {};
}

export default async function Pagina({ params }) {
  const { carta = "ita", materia } = await params;
  return <SimulacoesDaMateria carta={cartas[carta]} slug={materia} />;
}
