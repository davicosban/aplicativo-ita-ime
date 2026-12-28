import "./graficos.css";
import Link from "next/link";
import { Cruzamento } from "@/components/Cruzamento";
import { Faixa } from "@/components/Faixa";
import { Seta } from "@/components/Seta";

export function Cruzamentos({ carta }) {
  const base = `${carta.base}/aulas`;
  const materia = carta.materias.find((m) => m.slug === "biologia");
  return (
    <>
      <Faixa carta={carta} materia={materia} titulo="Quadro de cruzamentos" volta={<Link href={`${base}/biologia`} className="volta"><Seta para="esquerda" />{materia.nome}</Link>}>
        <p>Escolha os pais e veja a chance de cada filho.</p>
      </Faixa>
      <div className="pagina">
        <Cruzamento />
        <p className="acoes"><Link href={`${base}/treino-de-biologia#genetica`} className="botao secundario">Problemas de genética</Link></p>
      </div>
    </>
  );
}
