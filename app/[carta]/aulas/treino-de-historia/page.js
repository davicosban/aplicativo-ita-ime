import { TreinoComRegra } from "@/components/paginas/Contas";
import { cartas, novas } from "@/data/cartas";
import { temTempo } from "@/data/tempo";

export const dynamicParams = false;
export const generateStaticParams = () => novas.filter(temTempo).map((c) => ({ carta: c.id }));
export const metadata = { title: "Treino de História", description: "Que fato é este, o que veio primeiro e em que século: perguntas sorteadas da linha do tempo." };

export default async function Pagina({ params }) {
  return <TreinoComRegra carta={cartas[(await params).carta]} slug="historia" />;
}
