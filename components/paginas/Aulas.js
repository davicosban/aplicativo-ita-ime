import Link from "next/link";
import { Progresso } from "@/components/Visto";
import { LinkErros } from "@/components/Erros";
import { LinkFichas } from "@/components/Fichas";
import { Hoje } from "@/components/Hoje";
import { LinkPlano } from "@/components/LinkPlano";
import { Cena } from "@/components/Cena";
import { Estacao } from "@/components/Estacao";
import { Folha } from "@/components/Folha";
import { linhas } from "@/components/linhas";
import { cidade } from "@/components/relevos";
import { Troca } from "@/components/Troca";
import { baralhosDe } from "@/data/baralhos";
import { temBiologia, temGeografia } from "@/data/pratica";
import { temRedacao } from "@/data/redacao";
import { temConicas } from "@/data/conicas";
import { temTempo } from "@/data/tempo";

// largura de cada folha no mosaico de seis colunas; as fileiras de duas alternam a maior de lado
const fileiras = { 6: [2, 2, 2], 8: [3, 2, 3], 11: [3, 2, 3, 3] };
const vaosDe = (n) => {
  let par = 0;
  return (fileiras[n] ?? Array(Math.ceil(n / 3)).fill(3)).flatMap((f) => (f === 3 ? [2, 2, 2] : par++ % 2 ? [2, 4] : [4, 2]));
};

export function Aulas({ carta, children }) {
  const todos = Object.values(carta.auloes).flat();
  const prontos = baralhosDe(carta).map((b) => ({ id: b.id, ids: b.fichas.map((f) => f.id) }));
  const grupos = [
    ["Acompanhar", [["Diagnóstico", "/diagnostico"], ["Meu progresso", "/progresso"], ["Relógio de estudo", "/estudo"], ["Anotações", "/anotacoes"]]],
    ["Todo dia", [
      ["O que estudar hoje", "/hoje"],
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
      carta.id === "ita" && ["Questões de prova", "/resolucoes/lista"],
      temRedacao(carta) && ["Redação", "/treino-de-redacao"],
    ]],
    ["Consultar", [["Fórmulas", "/formulas"], ["Tabela periódica", "/formulas/tabela-periodica"], ["Unidades e constantes", "/formulas/unidades"], temTempo(carta) && ["Linha do tempo", "/linha-do-tempo"]]],
    ["Simular", [["Todas as matérias", "/simulacoes"], ["Gráficos de funções", "/formulas/graficos"], ["Círculo trigonométrico", "/formulas/circulo-trigonometrico"], temConicas(carta) && ["Cônicas", "/formulas/conicas"], ["Física", "/formulas/simulacoes"], ["Titulação", "/formulas/titulacao"], temBiologia(carta) && ["Cruzamentos", "/cruzamentos"]]],
  ];

  const vaos = vaosDe(carta.materias.length + 1);
  const resumo = (m) => {
    const lista = carta.topicos(m.slug);
    const n = lista.length;
    return (
      <>
        <small>{n ? `${n} ${n > 1 ? "tópicos" : "tópico"}` : "playlists em escolha"}</small>
        <Progresso ids={[...new Set(lista.flatMap((t) => [...t.videos, ...t.playlists].map((v) => v.id)))]} />
      </>
    );
  };
  const auloes = (
    <Link href={`${carta.base}/aulas/auloes`} className="trecho trecho-auloes">
      <span className="horas" aria-hidden="true">2 h+</span>
      <span className="rotulo"><span className="nome">Aulões</span><small>{todos.length} aulas de 2 horas ou mais</small><Progresso ids={todos.map((v) => v.id)} /></span>
    </Link>
  );

  return (
    <>
      <Cena tipo="folhas" titulo="Aulas por matéria">
        <p>Vídeos do YouTube, gratuitos, no player oficial de cada canal.</p>
      </Cena>
      <div className="pagina">
        <Hoje carta={carta.id} base={carta.base} prontos={prontos} />
        {carta.id === "enem" ? (
          <div className="folhas metro" style={cidade}>
            {linhas.map((l) => (
              <section key={l.id} data-linha={l.id} aria-labelledby={`t-${l.id}`}>
                <h2 id={`t-${l.id}`} className="dia">{l.nome}</h2>
                <ul>
                  {l.paradas.map((s) => carta.materias.find((m) => m.slug === s)).map((m) => (
                    <li key={m.slug}>
                      <Link href={`${carta.base}/aulas/${m.slug}`}>
                        <Troca nome={`enem-${m.slug}`}><Estacao materia={m.slug} /></Troca>
                        <span className="nome-estacao"><Troca nome={`titulo-enem-${m.slug}`} tipo="titulo"><span className="nome">{m.nome}</span></Troca>{resumo(m)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            {auloes}
          </div>
        ) : (
          <ul className="folhas">
            {carta.materias.map((m, i) => (
              <li key={m.slug} style={{ "--vao": vaos[i] }}>
                <Folha carta={carta} materia={m} href={`${carta.base}/aulas/${m.slug}`}>{resumo(m)}</Folha>
              </li>
            ))}
            <li style={{ "--vao": vaos.at(-1) }}>{auloes}</li>
          </ul>
        )}
        <div className="estojo">
          <LinkPlano carta={carta.id} base={carta.base} />
          <details>
          <summary>Ferramentas de estudo</summary>
          <dl>
            {grupos.map(([grupo, links]) => (
              <div key={grupo}>
                <dt>{grupo}</dt>
                {links.filter(Boolean).map((l) => <dd key={l[1] ?? l.key}>{Array.isArray(l) ? <Link href={l[1].startsWith("/resolucoes") ? l[1] : `${carta.base}/aulas${l[1]}`}>{l[0]}</Link> : l}</dd>)}
              </div>
            ))}
          </dl>
          </details>
        </div>
        {children}
      </div>
    </>
  );
}
