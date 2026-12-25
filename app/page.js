import Link from "next/link";
import { Mapa } from "@/components/Mapa";

export default function Inicio() {
  return (
    <section className="folha" aria-labelledby="titulo">
      <div className="moldura">
        <Mapa />
        <div className="cartela">
          <h1 id="titulo">Aulas grátis para ITA e IME, matéria por matéria</h1>
          <p>Escolha um pico no mapa. As aulas são vídeos do YouTube, no player oficial.</p>
          <div className="acoes">
            <Link href="/aulas" className="botao">Ver as aulas grátis</Link>
            <Link href="/resolucoes" className="botao secundario">Ver as resoluções</Link>
          </div>
          <p className="nota">Resoluções de prova do ITA e do IME, em PDF e em vídeo.</p>
        </div>
      </div>
    </section>
  );
}
