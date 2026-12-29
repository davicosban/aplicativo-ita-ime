import { Auloes } from "@/components/paginas/Auloes";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Aulões" };

export default async function Pagina({ params }) {
  return <Auloes carta={cartas[(await params).carta ?? "ita"]} />;
}
