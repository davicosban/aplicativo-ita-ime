import { Problemas } from "@/components/paginas/Contas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Treino de Matemática", description: "Problemas curtos de Matemática com números sorteados: PA e PG, contagem, geometria, funções e matrizes." };

export default async function Pagina({ params }) {
  return <Problemas carta={cartas[(await params).carta ?? "ita"]} slug="matematica" />;
}
