import Link from "next/link";
import { notFound } from "next/navigation";
import { Progresso } from "@/components/Visto";
import { temConicas } from "@/data/conicas";
import { Atalhos } from "@/components/Atalhos";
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
          {carta.id === "ita" && ["matematica", "fisica", "quimica", "portugues", "ingles"].includes(slug) && <Link href={`/resolucoes/por-assunto#${slug}`} className="botao secundario">Questões de prova</Link>}
        </p>
        <Atalhos base={base} grupos={[
          ["Assistir", [auloes[slug]?.length > 0 && [`Aulões de ${materia.nome} (${auloes[slug].length})`, `/auloes#${slug}`]]],
          ["Treinar", [
            slug === "matematica" && ["Contas sem calculadora", "/treino-de-contas"],
            slug === "quimica" && ["Balanceamento", "/balanceamento"],
            ...(baralhosDaMateria[slug] ?? []).map(([nome, id]) => [nome, `/fichas/${id}`]),
          ]],
          ["Consultar", [
            temFormulas && [`Fórmulas de ${materia.nome}`, `/formulas/${slug}`],
            slug === "quimica" && ["Tabela periódica", "/formulas/tabela-periodica"],
            slug === "fisica" && ["Unidades e constantes", "/formulas/unidades"],
            slug === "historia" && ["Linha do tempo", "/linha-do-tempo"],
          ]],
          ["Simular", [
            [`Simulações de ${materia.nome}`, `/simulacoes/${slug}`],
            slug === "matematica" && ["Gráficos de funções", "/formulas/graficos"],
            slug === "matematica" && ["Círculo trigonométrico", "/formulas/circulo-trigonometrico"],
            slug === "matematica" && temConicas(carta) && ["Cônicas", "/formulas/conicas"],
            slug === "quimica" && ["Curva de titulação", "/formulas/titulacao"],
            slug === "biologia" && ["Quadro de cruzamentos", "/cruzamentos"],
          ]],
        ]} />
      </div>
    </>
  );
}
