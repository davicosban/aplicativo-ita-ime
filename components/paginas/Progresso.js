import Link from "next/link";
import { Cena } from "@/components/Cena";
import { MeuProgresso } from "@/components/MeuProgresso";
import { equacoes } from "@/data/balancear";
import { treinosDe } from "@/data/treinos";
import { assuntosDasProvas } from "@/data/questoesresolvidas";
import { Seta } from "@/components/Seta";

export function Progresso({ carta }) {
  const materias = carta.materias.map((m) => ({
    slug: m.slug,
    nome: m.nome,
    topicos: carta.topicos(m.slug).map((t) => ({ slug: t.slug, titulo: t.titulo, aulas: t.videos.map((v) => [v.id, v.min ?? 0]), playlists: t.playlists.map((v) => v.id) })),
  }));
  return (
    <>
      <Cena tipo="subida" titulo="Meu progresso" volta={<Link href={`${carta.base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}>
        <p>O que você já assistiu, os treinos e os simulados que anotou. Só aparece neste aparelho.</p>
      </Cena>
      <div className="pagina">
        <MeuProgresso carta={carta.id} base={carta.base} materias={materias} treinos={treinosDe(carta)} assuntos={carta.id === "ita" ? assuntosDasProvas() : undefined} equacoes={equacoes.reduce((n, g) => n + g.lista.length, 0)} />
      </div>
    </>
  );
}
