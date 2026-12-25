import Link from "next/link";
import { Mapa } from "@/components/Mapa";
import { Pico } from "@/components/Pico";

export default function Inicio() {
  return (
    <section className="folha" aria-labelledby="titulo">
      <div className="moldura">
        <Mapa />
        <div className="cartela">
          <h1 id="titulo">Aulas grátis para ITA e IME, matéria por matéria</h1>
          <p>Escolha um pico no mapa. As aulas são vídeos do YouTube, no player oficial.</p>
          <Link href="/aulas" className="botao">Ver as aulas grátis</Link>
          <dl className="legenda">
            <div>
              <dt><Pico /></dt>
              <dd>Matéria, com aulas abertas a todos</dd>
            </div>
            <div>
              <dt><span className="simbolo trilha" /></dt>
              <dd><Link href="/resolucoes">Resoluções de prova</Link>, escritas e em vídeo</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
