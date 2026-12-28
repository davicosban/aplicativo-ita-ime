import "./contas.css";
import Link from "next/link";
import { Contas as Treino } from "@/components/Contas";
import { Faixa } from "@/components/Faixa";
import { Seta } from "@/components/Seta";

export function Problemas({ carta }) {
  return (
    <>
      <Faixa carta={carta} materia={carta.materias.find((m) => m.slug === "fisica")} titulo="Treino de Física" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Dez problemas curtos por vez. Errou, aparece a equação base e a conta. Use g = 10 m/s².</p>
      </Faixa>
      <div className="pagina">
        <Treino tipo="fisica" />
        <p className="acoes contas-links"><Link href={`${carta.base}/aulas/formulas/fisica`} className="botao secundario">Fórmulas de Física</Link><Link href={`${carta.base}/aulas/fichas/fisica`} className="botao secundario">Fichas das fórmulas</Link></p>
      </div>
    </>
  );
}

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
