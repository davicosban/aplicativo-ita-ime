import { Formulas } from "@/components/paginas/Formulas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Fórmulas", description: "Fórmulas de Matemática, Física e Química para o ITA e o IME, com link para as aulas de cada assunto." };

export default function Pagina() {
  return <Formulas carta={cartas.ita} />;
}
