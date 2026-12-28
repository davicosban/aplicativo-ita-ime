import Link from "next/link";
import { Faixa } from "@/components/Faixa";
import { Redacao as Folha } from "@/components/Redacao";
import { Seta } from "@/components/Seta";
import "./redacao.css";

export function Redacao({ carta }) {
  return (
    <>
      <Faixa carta={carta} titulo="Treino de redação" volta={<Link href={`${carta.base}/aulas/redacao`} className="volta"><Seta para="esquerda" />Redação</Link>}>
        <p>Temas que já caíram no Enem, de 2010 a 2026. Escreva, dê a sua nota e acompanhe a evolução.</p>
      </Faixa>
      <div className="pagina">
        <Folha base={carta.base} />
        <section className="parte">
          <h2>O que zera a redação</h2>
          <ul className="zera">
            <li>Fugir totalmente do tema.</li>
            <li>Escrever outro tipo de texto, e não uma dissertação argumentativa.</li>
            <li>Escrever até 7 linhas. O máximo é de 30.</li>
          </ul>
          <p>Os textos de apoio de cada ano estão na prova oficial, em <Link href={`${carta.base}/provas`}>Provas</Link>. As regras completas saem na cartilha do participante, do Inep.</p>
        </section>
      </div>
    </>
  );
}
