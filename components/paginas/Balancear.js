import "./balancear.css";
import Link from "next/link";
import { Balancear as Treino } from "@/components/Balancear";
import { Cena } from "@/components/Cena";
import { Seta } from "@/components/Seta";

export function Balancear({ carta }) {
  return (
    <>
      <Cena tipo="quadro" destaque={"2H₂ + O₂"} titulo="Balanceamento" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Escreva os coeficientes. Se algo não fechar, o site mostra em qual elemento.</p>
      </Cena>
      <div className="pagina">
        <Treino />
        <p className="acoes balanceamento-links"><Link href={`${carta.base}/aulas/quimica`} className="botao secundario">Aulas de Química</Link><Link href={`${carta.base}/aulas/fichas/ions`} className="botao secundario">Flashcards dos íons</Link></p>
      </div>
    </>
  );
}
