import { Estudo } from "@/components/paginas/Estudo";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Relógio de estudo" };

export default async function Pagina({ params }) {
  return <Estudo carta={cartas[(await params).carta ?? "ita"]} />;
}
