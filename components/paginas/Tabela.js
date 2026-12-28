import "./tabela.css";
import Link from "next/link";
import { Faixa } from "@/components/Faixa";
import { Seta } from "@/components/Seta";
import { Tabela as Periodica } from "@/components/Tabela";

export function Tabela({ carta }) {
  return (
    <>
      <Faixa carta={carta} materia={carta.materias.find((m) => m.slug === "quimica")} titulo="Tabela periódica" volta={<Link href={`${carta.base}/aulas/formulas`} className="volta"><Seta para="esquerda" />Fórmulas</Link>}>
        <p>Toque em um elemento para ver os dados dele.</p>
      </Faixa>
      <div className="pagina periodica">
        <Periodica />
        <p className="fonte">Dados do pacote <a href="https://github.com/lmmentel/mendeleev" target="_blank" rel="noopener">mendeleev</a>, de código aberto. Na prova, use os valores que ela fornecer. <Link href={`${carta.base}/aulas/quimica`}>Ver as aulas de Química</Link></p>
      </div>
    </>
  );
}
