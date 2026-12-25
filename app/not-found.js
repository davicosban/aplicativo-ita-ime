import Link from "next/link";
import { Faixa } from "@/components/Faixa";

export const metadata = { title: "Página não encontrada" };

export default function NaoAchada() {
  return (
    <>
      <Faixa x={1420} y={5100} titulo="Este ponto não está no mapa">
        <p>O endereço mudou ou foi digitado errado.</p>
      </Faixa>
      <div className="pagina">
        <p className="acoes">
          <Link href="/aulas" className="botao">Ver as aulas</Link>
          <Link href="/busca" className="botao secundario">Buscar um tópico</Link>
        </p>
      </div>
    </>
  );
}
