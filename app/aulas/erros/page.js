import { Erros } from "@/components/paginas/Erros";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Caderno de erros" };

export default function Pagina() {
  return <Erros carta={cartas.ita} />;
}
