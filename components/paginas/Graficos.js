import "./graficos.css";
import Link from "next/link";
import { Cena } from "@/components/Cena";
import { Grafico } from "@/components/Grafico";
import { Seta } from "@/components/Seta";

export function Graficos({ carta }) {
  const base = `${carta.base}/aulas`;
  return (
    <>
      <Cena tipo="curva" destaque={"graficos"} titulo="Gráficos de funções" volta={<Link href={`${base}/formulas`} className="volta"><Seta para="esquerda" />Fórmulas</Link>}>
        <p>Mexa nos coeficientes e veja a curva mudar.</p>
      </Cena>
      <div className="pagina">
        <Grafico />
        <p className="acoes contas-links"><Link href={`${base}/formulas/matematica`} className="botao secundario">Fórmulas de Matemática</Link><Link href={`${base}/treino-de-matematica`} className="botao secundario">Treino de Matemática</Link></p>
      </div>
    </>
  );
}
