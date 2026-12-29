import { Tabela } from "@/components/paginas/Tabela";
import { cartas } from "@/data/cartas";

export const metadata = { title: "Tabela periódica", description: "Tabela periódica interativa: massas, eletronegatividade, energia de ionização, configuração eletrônica e famílias." };

export default async function Pagina({ params }) {
  return <Tabela carta={cartas[(await params).carta ?? "ita"]} />;
}
