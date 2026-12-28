import "./graficos.css";
import Link from "next/link";
import { Cena } from "@/components/Cena";
import { Seta } from "@/components/Seta";
import { Conica } from "@/components/Conica";

export function Conicas({ carta }) {
  const base = `${carta.base}/aulas`;
  return (
    <>
      <Cena tipo="curva" destaque={"elipse"} titulo="Cônicas" volta={<Link href={`${base}/formulas`} className="volta"><Seta para="esquerda" />Fórmulas</Link>}>
        <p>Elipse, hipérbole e parábola, com focos e distâncias.</p>
      </Cena>
      <div className="pagina">
        <Conica />
        <p className="acoes"><Link href={`${base}/formulas/matematica#matematica-geometria-analitica`} className="botao secundario">Fórmulas de geometria analítica</Link><Link href={`${base}/treino-de-matematica#analitica`} className="botao secundario">Problemas de geometria analítica</Link></p>
      </div>
    </>
  );
}
