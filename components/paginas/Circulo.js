import "./graficos.css";
import Link from "next/link";
import { Faixa } from "@/components/Faixa";
import { Seta } from "@/components/Seta";
import { Circulo as Desenho } from "@/components/Circulo";

export function Circulo({ carta }) {
  const base = `${carta.base}/aulas`;
  return (
    <>
      <Faixa carta={carta} materia={carta.materias.find((m) => m.slug === "matematica")} titulo="Círculo trigonométrico" volta={<Link href={`${base}/formulas`} className="volta"><Seta para="esquerda" />Fórmulas</Link>}>
        <p>Gire o ponto e veja seno, cosseno e tangente mudarem.</p>
      </Faixa>
      <div className="pagina">
        <Desenho />
        <p className="acoes"><Link href={`${base}/formulas/matematica`} className="botao secundario">Fórmulas de Matemática</Link><Link href={`${base}/treino-de-contas#trigonometria`} className="botao secundario">Treinar os valores</Link></p>
      </div>
    </>
  );
}
