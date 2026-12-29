import { Erros } from "@/components/paginas/Erros";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Caderno de erros" };

export default async function Pagina({ params }) {
  return <Erros carta={cartas[(await params).carta ?? "ita"]} />;
}
