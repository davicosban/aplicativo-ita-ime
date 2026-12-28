import { SimulacoesDaMateria } from "@/components/paginas/Simulacoes";
import { cartas } from "@/data/cartas";
import { descricaoDasSimulacoes } from "@/data/ensaios";

export const dynamicParams = false;
export const generateStaticParams = () => cartas.ita.materias.map((m) => ({ materia: m.slug }));
export const generateMetadata = async ({ params }) => descricaoDasSimulacoes(cartas.ita, (await params).materia);

export default async function Pagina({ params }) {
  return <SimulacoesDaMateria carta={cartas.ita} slug={(await params).materia} />;
}
