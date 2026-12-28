import { Cruzamentos } from "@/components/paginas/Cruzamentos";
import { cartas, novas } from "@/data/cartas";
import { temBiologia } from "@/data/pratica";

export const dynamicParams = false;
export const generateStaticParams = () => novas.filter(temBiologia).map((c) => ({ carta: c.id }));
export const metadata = { title: "Quadro de cruzamentos", description: "Quadro de Punnett para um gene, dois genes, sangue ABO e daltonismo, com a chance de cada filho." };

export default async function Pagina({ params }) {
  return <Cruzamentos carta={cartas[(await params).carta]} />;
}
