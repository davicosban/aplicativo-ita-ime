import { Desafio } from "@/components/paginas/Contas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Desafio do dia", description: "Dez problemas curtos por dia, misturando Matemática, Física e Química, iguais para todo mundo." };

export default function Pagina() {
  return <Desafio carta={cartas.ita} />;
}
