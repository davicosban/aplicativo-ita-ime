import "./tempo.css";
import Link from "next/link";
import { Imprimir } from "@/components/Imprimir";
import { Faixa } from "@/components/Faixa";
import { Seta } from "@/components/Seta";
import { Tempo as Linha } from "@/components/Tempo";
import { tempoDe } from "@/data/tempo";

export function Tempo({ carta }) {
  return (
    <>
      <Faixa carta={carta} materia={carta.materias.find((m) => m.slug === "historia")} titulo="Linha do tempo" volta={<Link href={`${carta.base}/aulas/historia`} className="volta"><Seta para="esquerda" />História</Link>}>
        <p>O que acontecia no mundo enquanto o Brasil mudava, com link para as aulas.</p>
      </Faixa>
      <div className="pagina">
        <Linha base={carta.base} partes={tempoDe(carta)} />
        <p className="acoes"><Link href={`${carta.base}/aulas/fichas/datas`} className="botao secundario">Decorar as datas com fichas</Link> <Imprimir /></p>
      </div>
    </>
  );
}
