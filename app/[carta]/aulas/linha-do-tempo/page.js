import { Tempo } from "@/components/paginas/Tempo";
import { cartas, novas } from "@/data/cartas";
import { temTempo } from "@/data/tempo";

export const dynamicParams = false;
export const generateStaticParams = () => novas.filter(temTempo).map((c) => ({ carta: c.id }));
export const metadata = { title: "Linha do tempo", description: "Linha do tempo de História do Brasil e do mundo, com treino de datas e link para as aulas de cada período." };

export default async function Pagina({ params }) {
  return <Tempo carta={cartas[(await params).carta]} />;
}
