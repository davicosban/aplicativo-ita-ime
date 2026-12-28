import "./graficos.css";
import Link from "next/link";
import { Cena } from "@/components/Cena";
import { Circuito } from "@/components/Circuito";
import { Gas } from "@/components/Gas";
import { Lancamento } from "@/components/Lancamento";
import { Ondas } from "@/components/Ondas";
import { Optica } from "@/components/Optica";
import { Seta } from "@/components/Seta";

export function Simular({ carta }) {
  const base = `${carta.base}/aulas`;
  return (
    <>
      <Cena tipo="curva" destaque={"onda"} titulo="Simulações de Física" volta={<Link href={`${base}/formulas`} className="volta"><Seta para="esquerda" />Fórmulas</Link>}>
        <p>Mude os valores e veja o desenho e a conta mudarem juntos.</p>
      </Cena>
      <div className="pagina">
        <nav className="sim-indice" aria-label="Nesta página"><a href="#lancamento">Lançamento oblíquo</a><a href="#circuito">Circuito</a><a href="#gases">Gases</a><a href="#ondas">Ondas</a><a href="#optica">Lentes e espelhos</a></nav>
        <section className="parte" id="lancamento" aria-labelledby="t-lancamento">
          <h2 id="t-lancamento">Lançamento oblíquo</h2>
          <p>Sem resistência do ar e com g = 10 m/s². Guarde um lançamento a 30° e compare com o de 60°.</p>
          <Lancamento />
        </section>
        <section className="parte" id="circuito" aria-labelledby="t-circuito">
          <h2 id="t-circuito">Circuito com dois resistores</h2>
          <p>Passe de série para paralelo sem mudar os valores e compare as correntes.</p>
          <Circuito />
        </section>
        <section className="parte" id="gases" aria-labelledby="t-gases">
          <h2 id="t-gases">Transformações gasosas</h2>
          <p>Gás ideal monoatômico que começa a 300 K. Trabalho positivo é o que o gás faz ao expandir.</p>
          <Gas />
        </section>
        <section className="parte" id="ondas" aria-labelledby="t-ondas">
          <h2 id="t-ondas">Ondas em cordas e tubos</h2>
          <p>Troque o harmônico e conte os nós e os ventres.</p>
          <Ondas />
        </section>
        <section className="parte" id="optica" aria-labelledby="t-optica">
          <h2 id="t-optica">Lentes e espelhos</h2>
          <p>Leve o objeto para antes e para depois do foco e veja a imagem mudar.</p>
          <Optica />
        </section>
        <p className="acoes"><Link href={`${base}/simulacoes/fisica#rampa`} className="botao secundario">Bloco na rampa</Link><Link href={`${base}/simulacoes`} className="botao secundario">Todas as simulações</Link><Link href={`${base}/formulas/fisica`} className="botao secundario">Fórmulas de Física</Link><Link href={`${base}/treino-de-fisica`} className="botao secundario">Treino de Física</Link></p>
      </div>
    </>
  );
}
