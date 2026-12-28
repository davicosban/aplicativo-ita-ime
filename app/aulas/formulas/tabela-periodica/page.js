import { Tabela } from "@/components/paginas/Tabela";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Tabela periódica", description: "Tabela periódica interativa: massas, eletronegatividade, energia de ionização, configuração eletrônica e famílias." };

export default function Pagina() {
  return <Tabela carta={cartas.ita} />;
}
