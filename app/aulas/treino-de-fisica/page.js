import { Problemas } from "@/components/paginas/Contas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Treino de Física", description: "Problemas curtos de Física com números sorteados: cinemática, forças, energia, calor, eletricidade e ondas." };

export default function Pagina() {
  return <Problemas carta={cartas.ita} slug="fisica" />;
}
