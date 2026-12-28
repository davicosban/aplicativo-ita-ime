import { Notas } from "@/components/paginas/Notas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Anotações" };

export default function Pagina() {
  return <Notas carta={cartas.ita} />;
}
