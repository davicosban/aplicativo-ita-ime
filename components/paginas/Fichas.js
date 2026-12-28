import "katex/dist/katex-swap.min.css";
import "./formulas.css";
import "./fichas.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cena } from "@/components/Cena";
import { Baralhos, Estudar } from "@/components/Fichas";
import { Formula } from "@/components/Formula";
import { Seta } from "@/components/Seta";
import { baralhosDe } from "@/data/baralhos";

export const minhas = { id: "minhas", nome: "Meus flashcards", pergunta: "Lembra o verso?", fichas: [] };

export function Fichas({ carta }) {
  return (
    <>
      <Cena tipo="fichas" destaque={["however", "1822", "sen 30°"]} titulo="Flashcards" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>Cada flashcard volta no dia certo para você não esquecer.</p>
      </Cena>
      <div className="pagina">
        <Baralhos base={carta.base} prontos={baralhosDe(carta).map((b) => ({ id: b.id, area: b.area, nome: b.nome, ids: b.fichas.map((f) => f.id) }))} />
      </div>
    </>
  );
}

export function FichasDoBaralho({ carta, slug }) {
  const b = [...baralhosDe(carta), minhas].find((x) => x.id === slug);
  if (!b) notFound();
  return (
    <>
      <Cena tipo="fina" titulo={b.nome} volta={<Link href={`${carta.base}/aulas/fichas`} className="volta"><Seta para="esquerda" />Flashcards</Link>} />
      <div className="pagina">
        <Estudar base={carta.base} baralho={{ ...b, fichas: b.fichas.map(({ tex, verso, ...f }) => ({ ...f, chave: tex ?? verso, verso: tex ? <Formula tex={tex} /> : verso })) }} />
      </div>
    </>
  );
}
