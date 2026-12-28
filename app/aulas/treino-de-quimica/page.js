import { Problemas } from "@/components/paginas/Contas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Treino de Química", description: "Problemas curtos de Química com números sorteados: mol, estequiometria, soluções, pH e gases." };

export default function Pagina() {
  return <Problemas carta={cartas.ita} slug="quimica" />;
}
