import { TreinoComRegra } from "@/components/paginas/Contas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Treino de Inglês", description: "Frases para completar e aprender a regra: tempos verbais, condicionais, preposições, estrutura e conectivos." };

export default function Pagina() {
  return <TreinoComRegra carta={cartas.ita} slug="ingles" />;
}
