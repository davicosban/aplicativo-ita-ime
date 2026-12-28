import "./hoje.css";
import Link from "next/link";
import { Cena } from "@/components/Cena";
import { Roteiro } from "@/components/Roteiro";
import { Seta } from "@/components/Seta";
import { baralhosDe } from "@/data/baralhos";
import { conteudoDoPlano } from "@/data/conteudo";
import { treinosDe } from "@/data/treinos";

export function Hoje({ carta }) {
  return (
    <>
      <Cena tipo="agenda" titulo="O que estudar hoje" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Uma lista curta, na ordem em que vale a pena fazer.</p>
      </Cena>
      <div className="pagina">
        <Roteiro carta={carta.id} base={carta.base} prontos={baralhosDe(carta).map((b) => ({ id: b.id, ids: b.fichas.map((f) => f.id) }))} conteudo={conteudoDoPlano(carta)} treinos={treinosDe(carta)} />
      </div>
    </>
  );
}
