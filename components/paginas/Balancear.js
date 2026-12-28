import "./balancear.css";
import Link from "next/link";
import { Balancear as Treino } from "@/components/Balancear";
import { Faixa } from "@/components/Faixa";
import { Seta } from "@/components/Seta";

export function Balancear({ carta }) {
  return (
    <>
      <Faixa carta={carta} materia={carta.materias.find((m) => m.slug === "quimica")} titulo="Balanceamento" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Escreva os coeficientes. Se algo não fechar, o site mostra em qual elemento.</p>
      </Faixa>
      <div className="pagina">
        <Treino />
        <p className="acoes balanceamento-links"><Link href={`${carta.base}/aulas/quimica`} className="botao secundario">Aulas de Química</Link><Link href={`${carta.base}/aulas/fichas/ions`} className="botao secundario">Fichas dos íons</Link></p>
      </div>
    </>
  );
}
