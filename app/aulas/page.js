import Link from "next/link";
import { materias } from "@/data/materias";
import { auloes } from "@/data/auloes";
import { topicos } from "@/data/topicos";
import { Progresso } from "@/components/Visto";
import { Faixa } from "@/components/Faixa";
import { Pico } from "@/components/Pico";

export const metadata = { title: "Aulas" };

const todos = Object.values(auloes).flat();

export default function Aulas() {
  return (
    <>
      <Faixa x={1060} y={250} titulo="Aulas por matéria">
        <p>Vídeos do YouTube, gratuitos, no player oficial de cada canal.</p>
      </Faixa>
      <div className="pagina">
        <ul className="indice">
          {materias.map((m) => {
            const lista = topicos(m.slug);
            const n = lista.length;
            return (
              <li key={m.slug} className="linha">
                <Link href={`/aulas/${m.slug}`}><Pico />{m.nome}</Link>
                <span>{n ? `${n} ${n > 1 ? "tópicos" : "tópico"}` : "playlists em escolha"}</span>
                <p>{lista.map((t) => t.titulo).join(", ")}</p>
                <Progresso ids={[...new Set(lista.flatMap((t) => [...t.videos, ...t.playlists].map((v) => v.id)))]} />
              </li>
            );
          })}
          <li className="linha">
            <Link href="/aulas/auloes"><Pico />Aulões</Link>
            <span>{todos.length} aulas</span>
            <p>Aulas de 2 horas ou mais, separadas por matéria e nível</p>
            <Progresso ids={todos.map((v) => v.id)} />
          </li>
        </ul>
        <p className="fonte">
          Os tópicos seguem o <a href="https://vestibular.ita.br/programa_2026.pdf">Programa de Matérias 2026 do ITA</a> e os assuntos
          do edital CFG 2026 do IME.
        </p>
      </div>
    </>
  );
}
