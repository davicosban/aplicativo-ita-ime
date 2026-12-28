import { Problemas } from "@/components/paginas/Contas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Treino de Matemática", description: "Problemas curtos de Matemática com números sorteados: PA e PG, contagem, geometria, funções e matrizes." };

export default function Pagina() {
  return <Problemas carta={cartas.ita} slug="matematica" />;
}
