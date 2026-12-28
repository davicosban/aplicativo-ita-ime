import { Fichas } from "@/components/paginas/Fichas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Fichas de memória", description: "Fichas com revisão espaçada: fórmulas, elementos, íons, conectivos, falsos cognatos e as que você criar." };

export default function Pagina() {
  return <Fichas carta={cartas.ita} />;
}
