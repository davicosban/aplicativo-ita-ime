import Link from "next/link";
import { Faixa } from "@/components/Faixa";
import { Notas as Todas } from "@/components/Notas";
import { Seta } from "@/components/Seta";

export function Notas({ carta }) {
  const materias = carta.materias.map((m) => ({ slug: m.slug, nome: m.nome, topicos: carta.topicos(m.slug).map((t) => ({ slug: t.slug, titulo: t.titulo })) }));
  return (
    <>
      <Faixa carta={carta} {...(carta.id === "ita" && { x: 1420, y: 5100 })} titulo="Anotações" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>O que você escreveu em cada tópico. Só aparece neste aparelho.</p>
      </Faixa>
      <div className="pagina">
        <Todas carta={carta.id} base={carta.base} materias={materias} />
      </div>
    </>
  );
}
