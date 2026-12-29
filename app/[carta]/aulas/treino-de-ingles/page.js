import { TreinoComRegra } from "@/components/paginas/Contas";
import { cartas, novas } from "@/data/cartas";

export const dynamicParams = false;
export const generateStaticParams = () => novas.map((c) => ({ carta: c.id }));
export const metadata = { title: "Treino de Inglês", description: "Frases para completar e aprender a regra: tempos verbais, condicionais, preposições, estrutura e conectivos." };

export default async function Pagina({ params }) {
  return <TreinoComRegra carta={cartas[(await params).carta ?? "ita"]} slug="ingles" />;
}
