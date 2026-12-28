import "./tempo.css";
import Link from "next/link";
import { Imprimir } from "@/components/Imprimir";
import { Cena } from "@/components/Cena";
import { Seta } from "@/components/Seta";
import { Tempo as Linha } from "@/components/Tempo";
import { tempoDe } from "@/data/tempo";

export function Tempo({ carta }) {
  return (
    <>
      <Cena tipo="tempo" destaque={["1500", "1822", "1888", "1930", "1988"]} titulo="Linha do tempo" volta={<Link href={`${carta.base}/aulas/historia`} className="volta"><Seta para="esquerda" />História</Link>}>
        <p>O que acontecia no mundo enquanto o Brasil mudava, com link para as aulas.</p>
      </Cena>
      <div className="pagina">
        <Linha base={carta.base} partes={tempoDe(carta)} />
        <p className="acoes"><Link href={`${carta.base}/aulas/fichas/datas`} className="botao secundario">Decorar as datas com flashcards</Link> <Imprimir /></p>
      </div>
    </>
  );
}
