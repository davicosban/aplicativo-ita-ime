import { Balancear } from "@/components/paginas/Balancear";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Balanceamento de equações", description: "55 equações químicas para balancear, com a conta de cada elemento: tentativa, oxirredução e iônicas." };

export default async function Pagina({ params }) {
  return <Balancear carta={cartas[(await params).carta ?? "ita"]} />;
}
