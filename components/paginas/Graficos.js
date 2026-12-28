import "./graficos.css";
import "./tracador.css";
import Link from "next/link";
import { Cena } from "@/components/Cena";
import { Grafico } from "@/components/Grafico";
import { Seta } from "@/components/Seta";
import { Tracador } from "@/components/Tracador";

export function Graficos({ carta }) {
  const base = `${carta.base}/aulas`;
  return (
    <>
      <Cena tipo="curva" destaque={"graficos"} titulo="Gráficos de funções" volta={<Link href={`${base}/formulas`} className="volta"><Seta para="esquerda" />Fórmulas</Link>}>
        <p>Escreva a função que quiser ou comece por uma pronta.</p>
      </Cena>
      <div className="pagina">
        <nav className="sim-indice" aria-label="Nesta página"><a href="#escrever">Escrever a função</a><a href="#coeficientes">Mexer nos coeficientes</a></nav>
        <section className="parte" id="escrever" aria-labelledby="t-escrever">
          <h2 id="t-escrever">Escrever a função</h2>
          <p>Até seis de uma vez. Zeros, máximos, mínimos e cruzamentos aparecem sozinhos.</p>
          <Tracador />
        </section>
        <section className="parte" id="coeficientes" aria-labelledby="t-coeficientes">
          <h2 id="t-coeficientes">Mexer nos coeficientes</h2>
          <p>Escolha um tipo, mude os coeficientes ou descubra a função tracejada.</p>
          <Grafico />
        </section>
        <p className="acoes contas-links"><Link href={`${base}/formulas/matematica`} className="botao secundario">Fórmulas de Matemática</Link><Link href={`${base}/treino-de-matematica`} className="botao secundario">Treino de Matemática</Link></p>
      </div>
    </>
  );
}
