import "./contas.css";
import Link from "next/link";
import { Contas as Treino } from "@/components/Contas";
import { Faixa } from "@/components/Faixa";
import { Seta } from "@/components/Seta";

export function Contas({ carta }) {
  return (
    <>
      <Faixa carta={carta} materia={carta.materias.find((m) => m.slug === "matematica")} titulo="Treino de contas" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Dez contas por vez, sem calculadora, com o tempo correndo.</p>
      </Faixa>
      <div className="pagina">
        <Treino />
        <p className="acoes contas-links"><Link href={`${carta.base}/aulas/formulas/matematica`} className="botao secundario">Fórmulas de Matemática</Link></p>
      </div>
    </>
  );
}
