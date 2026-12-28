import Link from "next/link";
import { Cena } from "@/components/Cena";
import { Notas as Todas } from "@/components/Notas";
import { Seta } from "@/components/Seta";

export function Notas({ carta }) {
  const materias = carta.materias.map((m) => ({ slug: m.slug, nome: m.nome, topicos: carta.topicos(m.slug).map((t) => ({ slug: t.slug, titulo: t.titulo })) }));
  return (
    <>
      <Cena tipo="caderno" destaque={[["há dois anos atrás", "há dois anos"], ["NaCℓ é molécula", "é íon"]]} titulo="Anotações" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>O que você escreveu em cada tópico. Só aparece neste aparelho.</p>
      </Cena>
      <div className="pagina">
        <Todas carta={carta.id} base={carta.base} materias={materias} />
      </div>
    </>
  );
}
