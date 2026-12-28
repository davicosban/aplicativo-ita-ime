import Link from "next/link";
import { Progresso } from "@/components/Visto";
import { LinkErros } from "@/components/Erros";
import { LinkPlano } from "@/components/LinkPlano";
import { Faixa } from "@/components/Faixa";
import { Troca } from "@/components/Troca";
import { Simbolo } from "@/components/Simbolo";

export function Aulas({ carta, children }) {
  const todos = Object.values(carta.auloes).flat();

  return (
    <>
      <Faixa carta={carta} x={1060} y={250} titulo="Aulas por matéria">
        <p>Vídeos do YouTube, gratuitos, no player oficial de cada canal.</p>
      </Faixa>
      <div className="pagina">
        <p className="acoes"><LinkPlano carta={carta.id} base={carta.base} /><Link href={`${carta.base}/aulas/progresso`} className="botao secundario">Meu progresso</Link><Link href={`${carta.base}/aulas/estudo`} className="botao secundario">Relógio de estudo</Link><Link href={`${carta.base}/aulas/formulas`} className="botao secundario">Fórmulas</Link><LinkErros carta={carta.id} base={carta.base} /></p>
        <ul className="indice">
          {carta.materias.map((m) => {
            const lista = carta.topicos(m.slug);
            const n = lista.length;
            return (
              <li key={m.slug} className="linha">
                <Link href={`${carta.base}/aulas/${m.slug}`}><Troca nome={`${carta.id}-${m.slug}`}><Simbolo carta={carta} materia={m.slug} /></Troca><Troca nome={`titulo-${carta.id}-${m.slug}`} tipo="titulo"><span className="nome">{m.nome}</span></Troca></Link>
                <span>{n ? `${n} ${n > 1 ? "tópicos" : "tópico"}` : "playlists em escolha"}</span>
                <p>{lista.map((t) => t.titulo).join(", ")}</p>
                <Progresso ids={[...new Set(lista.flatMap((t) => [...t.videos, ...t.playlists].map((v) => v.id)))]} />
              </li>
            );
          })}
          <li className="linha">
            <Link href={`${carta.base}/aulas/auloes`}><Simbolo carta={carta} />Aulões</Link>
            <span>{todos.length} aulas</span>
            <p>Aulas de 2 horas ou mais, separadas por matéria e nível</p>
            <Progresso ids={todos.map((v) => v.id)} />
          </li>
        </ul>
        {children}
      </div>
    </>
  );
}
