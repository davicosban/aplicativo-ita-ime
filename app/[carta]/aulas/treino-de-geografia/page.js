import { Problemas } from "@/components/paginas/Contas";
import { cartas, novas } from "@/data/cartas";
import { temGeografia } from "@/data/pratica";

export const dynamicParams = false;
export const generateStaticParams = () => novas.filter(temGeografia).map((c) => ({ carta: c.id }));
export const metadata = { title: "Treino de Geografia", description: "Problemas curtos de Geografia com números sorteados: escala, fusos horários, população, clima e economia." };

export default async function Pagina({ params }) {
  return <Problemas carta={cartas[(await params).carta]} slug="geografia" />;
}
