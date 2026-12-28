import Link from "next/link";
import { notFound } from "next/navigation";
import { AcheiErro } from "@/components/AcheiErro";
import { Progresso } from "@/components/Visto";
import { Lembrar } from "@/components/Recente";
import { Caminho } from "@/components/Caminho";
import { Faixa } from "@/components/Faixa";
import { Cabe, Filtro } from "@/components/Filtro";
import { Nivel } from "@/components/Nivel";
import { Nota } from "@/components/Notas";
import { Seta } from "@/components/Seta";
import { Videos } from "@/components/Videos";
import { capas } from "@/data/capas";
import { temasDoTopico } from "@/data/formulas";
import { praticaDo } from "@/data/pratica";
import { resolvidasDoTopico } from "@/data/questoesresolvidas";
import { emOrdem } from "@/data/preferidos";

export function Topico({ carta, slug, topico: alvo }) {
  const { base, graus } = carta;
  const materia = carta.materias.find((m) => m.slug === slug);
  const lista = materia ? carta.topicos(slug) : [];
  const topico = lista.find((t) => t.slug === alvo);
  if (!topico) notFound();
  const niveis = graus
    .map((g) => ({
      ...g,
      grupos: [
        { titulo: "Aulas avulsas", itens: emOrdem(topico.videos.filter((v) => v.grau === g.id)) },
        { titulo: "Playlists", itens: emOrdem(topico.playlists.filter((v) => v.grau === g.id)).map((v) => ({ ...v, capa: v.capa ?? capas[v.id] })), lista: true },
      ].filter((x) => x.itens.length),
    }))
    .filter((g) => g.grupos.length);

  const temas = temasDoTopico(carta, slug, topico.slug);
  const pratica = praticaDo(carta, slug, topico.slug);
  const mexe = (x) => /^\/(simulacoes|cruzamentos|formulas\/(graficos|simulacoes|titulacao|circulo|conicas))/.test(x.href);
  const simular = pratica.filter(mexe), treinar = pratica.filter((x) => !mexe(x));
  // a mesma cor que o nível tem na página da matéria
  const usados = graus.filter((g) => lista.some((t) => [...t.playlists, ...t.videos].some((v) => v.grau === g.id)));
  const tom = (g) => usados.findIndex((x) => x.id === g.id);
  const juntos = [
    ["Fórmulas", temas.map((t) => [t.titulo, `/formulas/${slug}#${t.id}`])],
    ["Para simular", simular.map((x) => [x.nome, x.href])],
    ["Para treinar", treinar.map((x) => [x.nome, x.href])],
  ];
  const deProva = carta.id === "ita" ? resolvidasDoTopico(slug, topico.slug) : [];
  const i = lista.findIndex((t) => t.slug === topico.slug);
  const vizinhos = [
    { t: lista[i - 1], para: "esquerda", rotulo: "Tópico anterior" },
    { t: lista[i + 1], para: "direita", rotulo: "Próximo tópico" },
  ].filter((v) => v.t);

  const so = (itens) => itens.map(({ id, min }) => ({ id, min }));
  const ids = (t) => [...t.videos, ...t.playlists].map((v) => v.id);

  return (
    <>
      <Caminho passos={[[`Carta ${carta.nome}`, carta.inicio], ["Aulas", `${base}/aulas`], [materia.nome, `${base}/aulas/${slug}`], [topico.titulo, `${base}/aulas/${slug}/${topico.slug}`]]} />
      <Lembrar carta={carta.id} slug={slug} topico={topico.slug} titulo={topico.titulo} materia={materia.nome} ids={ids(topico)} idsMateria={[...new Set(lista.flatMap(ids))]} />
      <Faixa
        carta={carta}
        materia={materia}
        porte="passagem"
        titulo={topico.titulo}
        nomeTitulo={`titulo-${carta.id}-${slug}-${topico.slug}`}
        volta={<Link href={`${base}/aulas/${slug}`} className="volta"><Seta para="esquerda" />{materia.nome}</Link>}
      >
        <Progresso ids={ids(topico)} />
      </Faixa>
      <div className="pagina larga topico">
        <nav className="por-nivel" aria-label="Níveis" style={{ "--n": niveis.length }}>
          <ul className="niveis">
            {niveis.map((g) => (
              <li key={g.id}><a href={`#${g.id}`} data-b={tom(g)}><Nivel id={g.id} carta={carta} />{g.nome}<small>{g.grupos.reduce((n, x) => n + x.itens.length, 0)}<span className="oculto"> aulas e playlists</span></small></a></li>
            ))}
            <li className="ir-ao-apoio"><a href="#apoio">{deProva.length ? "Questões de prova e anotações" : temas.length ? "Fórmulas e anotações" : pratica.length ? "Treinos e anotações" : "Anotações"}</a></li>
          </ul>
        </nav>
        <div className="aulas-do-topico">
        <Filtro itens={so([...topico.videos, ...topico.playlists])}>
        {niveis.map((g) => (
          <Cabe como="section" de={so(g.grupos.flatMap((x) => x.itens))} key={g.id} id={g.id} className="aula" data-b={tom(g)}>
            <header className="aula-nivel"><h2><Nivel id={g.id} carta={carta} />{g.nome}</h2><p>{g.descricao}</p></header>
            {g.grupos.map((grupo) => (
              <Cabe de={so(grupo.itens)} key={grupo.titulo}>
                <h3>{grupo.titulo}</h3>
                <Videos itens={grupo.itens} lista={grupo.lista} nome={topico.titulo} />
              </Cabe>
            ))}
          </Cabe>
        ))}
        </Filtro>
        </div>
        <aside className="apoio" id="apoio" aria-label="Neste tópico" style={{ "--n": niveis.length }}>
          {juntos.map(([nome, links]) => links.length > 0 && (
            <div key={nome} className="ao-formulario">
              <h2>{nome}</h2>
              <ul>{links.map(([titulo, para]) => <li key={para}><Link href={`${base}/aulas${para}`}>{titulo}</Link></li>)}</ul>
            </div>
          ))}
          {deProva.length > 0 && (
            <div className="ao-formulario de-prova">
              <h2>Questões de prova resolvidas</h2>
              <ul>{deProva.map((p) => <li key={p.id}><span>{p.nome}</span><div>{p.lista.map((q) => <Link key={q.n} href={`/resolucoes/${p.id}#q${q.n}`} aria-label={`Questão ${q.n} do ${p.nome}: ${q.assunto}`}>{q.n}</Link>)}</div></li>)}</ul>
              {deProva.flatMap((p) => p.lista).length > 1 && <p><Link className="juntas" href={`/resolucoes/por-assunto/${slug}/${topico.slug}`} prefetch={false}>Responder todas juntas</Link></p>}
            </div>
          )}
          <Nota chave={`${carta.id}/${slug}/${topico.slug}`} titulo={topico.titulo} base={base} />
          <p className="erro-na-aula">Vídeo fora do ar ou no tópico errado? <AcheiErro sobre={`${topico.titulo}, ${materia.nome} (${carta.nome})`} linhas={["Aula:"]} /></p>
        </aside>
        <nav className="vizinhos" aria-label="Outros tópicos">
          {vizinhos.map(({ t, para, rotulo }) => (
            <Link key={para} href={`${base}/aulas/${slug}/${t.slug}`} data-para={para}>
              <Seta para={para} />
              <span>{rotulo}<strong>{t.titulo}</strong></span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
