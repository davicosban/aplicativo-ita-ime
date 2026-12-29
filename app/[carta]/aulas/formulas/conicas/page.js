import { Conicas } from "@/components/paginas/Conicas";
import { cartas, novas } from "@/data/cartas";
import { temConicas } from "@/data/conicas";

export const dynamicParams = false;
export const generateStaticParams = () => novas.filter(temConicas).map((c) => ({ carta: c.id }));
export const metadata = { title: "Cônicas", description: "Elipse, hipérbole e parábola interativas: equação reduzida, focos, excentricidade e a propriedade das distâncias." };

export default async function Pagina({ params }) {
  return <Conicas carta={cartas[(await params).carta ?? "ita"]} />;
}
