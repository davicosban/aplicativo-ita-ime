import { Problemas } from "@/components/paginas/Contas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Treino de Química", description: "Problemas curtos de Química com números sorteados: mol, estequiometria, soluções, pH e gases." };

export default async function Pagina({ params }) {
  return <Problemas carta={cartas[(await params).carta ?? "ita"]} slug="quimica" />;
}
