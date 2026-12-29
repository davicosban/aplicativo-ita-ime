import { TreinoComRegra } from "@/components/paginas/Contas";
import { cartas, novas } from "@/data/cartas";

export const dynamicParams = false;
export const generateStaticParams = () => novas.map((c) => ({ carta: c.id }));
export const metadata = { title: "Treino de Português", description: "Frases para completar e aprender a regra: crase, concordância, regência, vírgula, ortografia e pronomes." };

export default async function Pagina({ params }) {
  return <TreinoComRegra carta={cartas[(await params).carta ?? "ita"]} slug="portugues" />;
}
