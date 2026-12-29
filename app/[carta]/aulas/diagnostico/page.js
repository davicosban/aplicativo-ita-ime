import { Diagnostico } from "@/components/paginas/Diagnostico";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Diagnóstico" };

export default async function Pagina({ params }) {
  return <Diagnostico carta={cartas[(await params).carta ?? "ita"]} />;
}
