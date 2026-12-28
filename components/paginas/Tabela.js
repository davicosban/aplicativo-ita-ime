import "./tabela.css";
import Link from "next/link";
import { Imprimir } from "@/components/Imprimir";
import { Cena } from "@/components/Cena";
import { Seta } from "@/components/Seta";
import { Tabela as Periodica } from "@/components/Tabela";

export function Tabela({ carta }) {
  return (
    <>
      <Cena tipo="elementos" destaque={[[1, "H"], [6, "C"], [8, "O"], [11, "Na"], [17, "Cℓ"], [26, "Fe"]]} titulo="Tabela periódica" volta={<Link href={`${carta.base}/aulas/formulas`} className="volta"><Seta para="esquerda" />Fórmulas</Link>}>
        <p>Toque em um elemento para ver os dados dele.</p>
      </Cena>
      <div className="pagina periodica">
        <Periodica />
        <p className="acoes"><Link href={`${carta.base}/aulas/fichas/elementos`} className="botao secundario">Decorar os símbolos com flashcards</Link><Link href={`${carta.base}/aulas/fichas/ions`} className="botao secundario">Flashcards dos íons</Link> <Imprimir /></p>
        <p className="fonte">Dados do pacote <a href="https://github.com/lmmentel/mendeleev" target="_blank" rel="noopener">mendeleev</a>, de código aberto. Na prova, use os valores que ela fornecer. <Link href={`${carta.base}/aulas/quimica`}>Ver as aulas de Química</Link></p>
      </div>
    </>
  );
}
