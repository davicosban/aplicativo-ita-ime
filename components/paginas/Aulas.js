import Link from "next/link";
import { Progresso } from "@/components/Visto";
import { LinkErros } from "@/components/Erros";
import { LinkFichas } from "@/components/Fichas";
import { Hoje } from "@/components/Hoje";
import { LinkPlano } from "@/components/LinkPlano";
import { Faixa } from "@/components/Faixa";
import { Troca } from "@/components/Troca";
import { baralhosDe } from "@/data/baralhos";
import { temBiologia, temGeografia } from "@/data/pratica";
import { temRedacao } from "@/data/redacao";
import { temConicas } from "@/data/conicas";
import { temTempo } from "@/data/tempo";
import { Simbolo } from "@/components/Simbolo";

export function Aulas({ carta, children }) {
  const todos = Object.values(carta.auloes).flat();
  const prontos = baralhosDe(carta).map((b) => ({ id: b.id, ids: b.fichas.map((f) => f.id) }));
  const grupos = [
    ["Acompanhar", [["Meu progresso", "/progresso"], ["Relógio de estudo", "/estudo"], ["Anotações", "/anotacoes"]]],
    ["Todo dia", [
      ["Desafio do dia", "/desafio-do-dia"],
      <LinkFichas key="fichas" base={carta.base} prontos={prontos} />,
      <LinkErros key="erros" carta={carta.id} base={carta.base} className={null} />,
    ]],
    ["Treinar", [
      ["Contas", "/treino-de-contas"],
      ["Matemática", "/treino-de-matematica"],
      ["Física", "/treino-de-fisica"],
      ["Química", "/treino-de-quimica"],
      temBiologia(carta) && ["Biologia", "/treino-de-biologia"],
      temTempo(carta) && ["História", "/treino-de-historia"],
      temGeografia(carta) && ["Geografia", "/treino-de-geografia"],
      ["Português", "/treino-de-portugues"],
      ["Inglês", "/treino-de-ingles"],
      ["Balanceamento", "/balanceamento"],
      temRedacao(carta) && ["Redação", "/treino-de-redacao"],
    ]],
    ["Consultar", [["Fórmulas", "/formulas"], ["Tabela periódica", "/formulas/tabela-periodica"], ["Unidades e constantes", "/formulas/unidades"], temTempo(carta) && ["Linha do tempo", "/linha-do-tempo"]]],
    ["Simular", [["Gráficos de funções", "/formulas/graficos"], ["Círculo trigonométrico", "/formulas/circulo-trigonometrico"], temConicas(carta) && ["Cônicas", "/formulas/conicas"], ["Física", "/formulas/simulacoes"], ["Titulação", "/formulas/titulacao"], temBiologia(carta) && ["Cruzamentos", "/cruzamentos"]]],
  ];

  return (
    <>
      <Faixa carta={carta} x={1060} y={250} titulo="Aulas por matéria">
        <p>Vídeos do YouTube, gratuitos, no player oficial de cada canal.</p>
      </Faixa>
      <div className="pagina">
        <Hoje carta={carta.id} base={carta.base} prontos={prontos} />
        <div className="estojo">
          <LinkPlano carta={carta.id} base={carta.base} />
          <details>
          <summary>Ferramentas de estudo</summary>
          <dl>
            {grupos.map(([grupo, links]) => (
              <div key={grupo}>
                <dt>{grupo}</dt>
                {links.filter(Boolean).map((l) => <dd key={l[1] ?? l.key}>{Array.isArray(l) ? <Link href={`${carta.base}/aulas${l[1]}`}>{l[0]}</Link> : l}</dd>)}
              </div>
            ))}
          </dl>
          </details>
        </div>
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
