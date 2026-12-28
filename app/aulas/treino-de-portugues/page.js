import { TreinoComRegra } from "@/components/paginas/Contas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Treino de Português", description: "Frases para completar e aprender a regra: crase, concordância, regência, vírgula, ortografia e pronomes." };

export default function Pagina() {
  return <TreinoComRegra carta={cartas.ita} slug="portugues" />;
}
