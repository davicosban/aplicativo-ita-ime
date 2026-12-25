import { Procura } from "@/components/paginas/Procura";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Busca" };

export default function Pagina() {
  return <Procura carta={cartas.ita} />;
}
