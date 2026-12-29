import { Unidades } from "@/components/paginas/Unidades";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Unidades e constantes", description: "Conversor de unidades, constantes de Física e Química e prefixos do SI." };

export default async function Pagina({ params }) {
  return <Unidades carta={cartas[(await params).carta ?? "ita"]} />;
}
