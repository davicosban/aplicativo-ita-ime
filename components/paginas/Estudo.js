import Link from "next/link";
import { Estudo as Relogio } from "@/components/Estudo";
import { Faixa } from "@/components/Faixa";
import { Seta } from "@/components/Seta";

export function Estudo({ carta }) {
  const materias = carta.materias.filter((m) => carta.topicos(m.slug).length).map((m) => ({ slug: m.slug, nome: m.nome }));
  return (
    <>
      <Faixa carta={carta} {...(carta.id === "ita" && { x: 1250, y: 3600 })} titulo="Relógio de estudo" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Conte o tempo de cada matéria e veja a sua semana. Só aparece neste aparelho.</p>
      </Faixa>
      <div className="pagina">
        <Relogio carta={carta.id} materias={materias} />
      </div>
    </>
  );
}
