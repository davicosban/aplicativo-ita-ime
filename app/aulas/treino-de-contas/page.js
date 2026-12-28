import { Contas } from "@/components/paginas/Contas";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Treino de contas", description: "Contas sorteadas para treinar sem calculadora: frações, potências, logaritmos, porcentagem e trigonometria." };

export default function Pagina() {
  return <Contas carta={cartas.ita} />;
}
