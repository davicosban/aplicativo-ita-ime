import { Redacao } from "@/components/paginas/Redacao";
import { cartas, novas } from "@/data/cartas";
import { temRedacao } from "@/data/redacao";

export const dynamicParams = false;
export const generateStaticParams = () => novas.filter(temRedacao).map((c) => ({ carta: c.id }));
export const metadata = { title: "Treino de redação", description: "Temas da redação do Enem de 2010 a 2026, com rascunho salvo no aparelho e autoavaliação pelas cinco competências." };

export default async function Pagina({ params }) {
  return <Redacao carta={cartas[(await params).carta]} />;
}
