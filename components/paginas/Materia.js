import Link from "next/link";
import { notFound } from "next/navigation";
import { Progresso } from "@/components/Visto";
import { temConicas } from "@/data/conicas";
import { Caminho } from "@/components/Caminho";
import { Faixa } from "@/components/Faixa";
import { Nivel } from "@/components/Nivel";
import { Seta } from "@/components/Seta";
import { Troca } from "@/components/Troca";
import { formulasDe } from "@/data/formulas";
import { baralhosDaMateria } from "@/data/pratica";
import { temRedacao } from "@/data/redacao";

export function Materia({ carta, slug }) {
  const { base, auloes, topicos } = carta;
  const materia = carta.materias.find((m) => m.slug === slug);
  if (!materia) notFound();
  const lista = topicos(slug);
  const temFormulas = formulasDe(carta).some((m) => m.slug === slug);
  const quantos = (t, g) => [...t.playlists, ...t.videos].filter((v) => v.grau === g.id).length;
  // coluna só para nível que tem aula
  const graus = carta.graus.filter((g) => lista.some((t) => quantos(t, g)));

  const maior = Math.max(...lista.map((t) => t.videos.length + t.playlists.length));

  return (
    <>
      <Caminho passos={[[`Carta ${carta.nome}`, carta.inicio], ["Aulas", `${base}/aulas`], [materia.nome, `${base}/aulas/${slug}`]]} />
      <Faixa
        carta={carta}
        materia={materia}
        porte="capa"
        titulo={materia.nome}
        nomeTitulo={`titulo-${carta.id}-${slug}`}
        volta={<Link href={`${base}/aulas`} className="volta"><Seta para="esquerda" />Aulas</Link>}
      />
      <div className="pagina">
        <dl className="legenda">
          {graus.map((g, i) => (
            <div key={g.id}>
              <dt><span className="cor-nivel" data-b={i} /><Nivel id={g.id} carta={carta} />{g.nome}</dt>
              <dd>{g.descricao}</dd>
            </div>
          ))}
        </dl>
        <ul className="perfil">
          {lista.map((t) => (
            <li key={t.slug}>
              <Link href={`${base}/aulas/${slug}/${t.slug}`}>
                <span>
                  <Troca nome={`titulo-${carta.id}-${slug}-${t.slug}`} tipo="titulo"><span className="nome">{t.titulo}</span></Troca>
                  <Progresso ids={[...t.videos, ...t.playlists].map((v) => v.id)} />
                </span>
                <span className="barras">
                  {graus.map((g, i) => quantos(t, g) > 0 && <span key={g.id} data-b={i} style={{ "--parte": quantos(t, g) / maior }}>{quantos(t, g)}<span className="oculto"> em {g.nome}</span></span>)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="acoes">
          {slug === "historia" && <Link href={`${base}/aulas/treino-de-historia`} className="botao">Treinar com perguntas</Link>}
          {slug === "redacao" && temRedacao(carta) && <Link href={`${base}/aulas/treino-de-redacao`} className="botao">Treinar com temas do Enem</Link>}
          {["matematica", "fisica", "quimica", "biologia", "geografia"].includes(slug) && <Link href={`${base}/aulas/treino-de-${slug}`} className="botao">Treinar com problemas</Link>}
          {["portugues", "ingles", "linguas"].includes(slug) && <Link href={`${base}/aulas/treino-de-${slug === "portugues" ? slug : "ingles"}`} className="botao">{slug === "linguas" ? "Treinar o inglês" : "Treinar com frases"}</Link>}
          {auloes[slug]?.length > 0 && <Link href={`${base}/aulas/auloes#${slug}`} className="botao secundario">Aulões de {materia.nome} ({auloes[slug].length})</Link>}
          {temFormulas && <Link href={`${base}/aulas/formulas/${slug}`} className="botao secundario">Fórmulas de {materia.nome}</Link>}
          {slug === "historia" && <Link href={`${base}/aulas/linha-do-tempo`} className="botao secundario">Linha do tempo</Link>}
          {slug === "matematica" && <Link href={`${base}/aulas/treino-de-contas`} className="botao secundario">Treino de contas</Link>}
          {slug === "matematica" && <Link href={`${base}/aulas/formulas/graficos`} className="botao secundario">Gráficos de funções</Link>}
          {slug === "fisica" && <Link href={`${base}/aulas/formulas/simulacoes`} className="botao secundario">Simulações</Link>}
          {slug === "fisica" && <Link href={`${base}/aulas/formulas/unidades`} className="botao secundario">Unidades e constantes</Link>}
          {slug === "biologia" && <Link href={`${base}/aulas/cruzamentos`} className="botao secundario">Quadro de cruzamentos</Link>}
          {slug === "matematica" && <Link href={`${base}/aulas/formulas/circulo-trigonometrico`} className="botao secundario">Círculo trigonométrico</Link>}
          {slug === "matematica" && temConicas(carta) && <Link href={`${base}/aulas/formulas/conicas`} className="botao secundario">Cônicas</Link>}
          {slug === "quimica" && <Link href={`${base}/aulas/formulas/titulacao`} className="botao secundario">Curva de titulação</Link>}
          {slug === "quimica" && <Link href={`${base}/aulas/balanceamento`} className="botao secundario">Treinar balanceamento</Link>}
          {slug === "quimica" && <Link href={`${base}/aulas/formulas/tabela-periodica`} className="botao secundario">Tabela periódica</Link>}
          {baralhosDaMateria[slug]?.map(([nome, id]) => <Link key={id} href={`${base}/aulas/fichas/${id}`} className="botao secundario">{nome}</Link>)}
        </p>
      </div>
    </>
  );
}
