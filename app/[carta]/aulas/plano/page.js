import { Plano } from "@/components/paginas/Plano";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Plano de estudos" };

export default async function Pagina({ params }) {
  return <Plano carta={cartas[(await params).carta ?? "ita"]} />;
}
