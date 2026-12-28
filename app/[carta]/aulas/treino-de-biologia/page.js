import { Problemas } from "@/components/paginas/Contas";
import { cartas, novas } from "@/data/cartas";
import { temBiologia } from "@/data/pratica";

export const dynamicParams = false;
export const generateStaticParams = () => novas.filter(temBiologia).map((c) => ({ carta: c.id }));
export const metadata = { title: "Treino de Biologia", description: "Problemas curtos de Biologia com números sorteados: genética, DNA, cromossomos, populações e ecologia." };

export default async function Pagina({ params }) {
  return <Problemas carta={cartas[(await params).carta]} slug="biologia" />;
}
