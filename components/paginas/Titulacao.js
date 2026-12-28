import "./graficos.css";
import Link from "next/link";
import { Cena } from "@/components/Cena";
import { Seta } from "@/components/Seta";
import { Titulacao as Curva } from "@/components/Titulacao";

export function Titulacao({ carta }) {
  const base = `${carta.base}/aulas`;
  return (
    <>
      <Cena tipo="curva" destaque={"titulacao"} titulo="Curva de titulação" volta={<Link href={`${base}/formulas`} className="volta"><Seta para="esquerda" />Fórmulas</Link>}>
        <p>Pingue a base, siga o pH e veja se o indicador serve.</p>
      </Cena>
      <div className="pagina">
        <Curva />
        <p className="acoes"><Link href={`${base}/formulas/quimica`} className="botao secundario">Fórmulas de Química</Link><Link href={`${base}/treino-de-quimica`} className="botao secundario">Treino de Química</Link></p>
      </div>
    </>
  );
}
