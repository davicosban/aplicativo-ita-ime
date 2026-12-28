import Link from "next/link";
import { Erros as Caderno } from "@/components/Erros";
import { Faixa } from "@/components/Faixa";
import { Seta } from "@/components/Seta";

export function Erros({ carta }) {
  const materias = carta.materias
    .map((m) => ({ slug: m.slug, nome: m.nome, topicos: carta.topicos(m.slug).map((t) => ({ slug: t.slug, titulo: t.titulo })) }))
    .filter((m) => m.topicos.length);
  return (
    <>
      <Faixa carta={carta} {...(carta.id === "ita" && { x: 1700, y: 2300 })} titulo="Caderno de erros" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Anote o que errou e reveja em 1, 7 e 30 dias. Só aparece neste aparelho.</p>
      </Faixa>
      <div className="pagina">
        <Caderno carta={carta.id} base={carta.base} materias={materias} />
      </div>
    </>
  );
}
