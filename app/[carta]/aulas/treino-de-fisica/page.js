import { Problemas } from "@/components/paginas/Contas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Treino de Física", description: "Problemas curtos de Física com números sorteados: cinemática, forças, energia, calor, eletricidade e ondas." };

export default async function Pagina({ params }) {
  return <Problemas carta={cartas[(await params).carta ?? "ita"]} slug="fisica" />;
}
