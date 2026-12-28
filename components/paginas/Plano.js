import Link from "next/link";
import { Cena } from "@/components/Cena";
import { MeuPlano } from "@/components/MeuPlano";
import { Seta } from "@/components/Seta";
import { conteudoDoPlano } from "@/data/conteudo";

export function Plano({ carta }) {
  return (
    <>
      <Cena tipo="agenda" titulo="Plano de estudos" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>As aulas da carta divididas pelas semanas que faltam até a sua prova.</p>
      </Cena>
      <div className="pagina larga">
        <MeuPlano id={carta.id} base={carta.base} conteudo={conteudoDoPlano(carta)} niveis={carta.graus.map((g) => g.nome)} />
      </div>
    </>
  );
}
