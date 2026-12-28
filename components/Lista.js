"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { chaveDe, gabaritoDe, listaValida, sortear } from "@/data/lista";
import { erradasDe, provasResolvidas, respostasValidas } from "@/data/provasresolvidas";
import { gravar, lerGuardado, useGuardado } from "./guardado";
import { Seta } from "./Seta";

const vazio = {};
export function useLista() {
  const guardada = useGuardado("lista", null);
  return useMemo(() => listaValida(guardada), [guardada]);
}
// a resposta dada em qualquer página vale para a lista, se a questão estiver nela
export const anotarNaLista = (prova, n, letra) => {
  const l = listaValida(lerGuardado("lista")), c = chaveDe(prova, n);
  if (!l?.q.some((x) => chaveDe(...x) === c)) return;
  const r = { ...l.r };
  if (letra) r[c] = letra;
  else delete r[c];
  gravar("lista", { ...l, r });
};
const endereco = ([prova, n]) => `/resolucoes/${prova}/${n}`;
const quantas = (n) => (n === 1 ? "1 questão" : `${n} questões`);

// devolve false se a pessoa não quis trocar a lista que estava no meio
function trocar(router, itens, total) {
  const antes = listaValida(lerGuardado("lista"));
  const feitas = antes ? Object.keys(antes.r).length : 0;
  if (feitas && feitas < antes.q.length && !confirm("Você está no meio de uma lista. Montar outra no lugar dela? As respostas que já deu continuam guardadas.")) return;
  const q = sortear(itens, total);
  gravar("lista", { q, r: {} });
  router.push(endereco(q[0]));
}

export function ListaDeErradas({ itens }) {
  const router = useRouter();
  const n = Math.min(10, itens.length);
  return <button type="button" className="botao" onClick={() => trocar(router, itens, 10)}>{n === 1 ? "Refazer a questão" : n === itens.length ? `Refazer as ${n} em sequência` : `Refazer ${n} sorteadas`}</button>;
}

const situacoes = [["novas", "As que não respondi"], ["erradas", "As que errei"], ["todas", "Todas"]];

// assuntos: { "ita-2027": ["Espelho girante", …] }, o nome de cada questão
// provas: { "ita-2027": ["fisica/optica", …] }; titulos: { "fisica/optica": ["Óptica", "Física"] }
export function MontarLista({ provas, titulos, materias, assuntos: nomes }) {
  const router = useRouter();
  const lista = useLista();
  const guardadas = useGuardado("provas", vazio);
  const tudo = useMemo(() => respostasValidas(guardadas), [guardadas]);
  const [vest, setVest] = useState(["ITA", "IME"]);
  const [quais, setQuais] = useState(["matematica", "fisica", "quimica"]);
  const [assunto, setAssunto] = useState("");
  const [situacao, setSituacao] = useState("novas");
  const [total, setTotal] = useState(10);

  const assuntos = quais.length === 1 ? Object.entries(titulos).filter(([c]) => c.startsWith(`${quais[0]}/`)) : [];
  const servem = useMemo(() => {
    const erradas = new Set(erradasDe(tudo).map((q) => chaveDe(q.prova, q.n)));
    return provasResolvidas.filter((p) => vest.includes(p.vest)).flatMap((p) => provas[p.id].map((a, i) => [p.id, i + 1, a]))
      .filter(([prova, n, a]) => gabaritoDe(prova, n) !== "*" && (assunto ? a === assunto : quais.includes(a.split("/")[0]))
        && (situacao === "todas" || (situacao === "novas" ? !tudo[prova]?.[n] : erradas.has(chaveDe(prova, n)))))
      .map(([prova, n]) => [prova, n]);
  }, [tudo, vest, quais, assunto, situacao, provas]);
  const mudar = (l, por, x) => por(l.includes(x) ? l.filter((y) => y !== x) : [...l, x]);

  return (
    <>
      {lista && <SuaLista key={lista.q.map((x) => chaveDe(...x)).join()} lista={lista} nomes={nomes} />}
      <form className="montar-lista" aria-labelledby="t-montar" onSubmit={(e) => { e.preventDefault(); if (servem.length) trocar(router, servem, total); }}>
        <h2 id="t-montar">{lista ? "Montar outra" : "Escolha as questões"}</h2>
        <fieldset>
          <legend>Provas</legend>
          <div className="escolher">{["ITA", "IME"].map((v) => <label key={v}><input type="checkbox" checked={vest.includes(v)} onChange={() => mudar(vest, setVest, v)} />{v}</label>)}</div>
        </fieldset>
        <fieldset>
          <legend>Matérias</legend>
          <div className="escolher">{materias.map(([slug, nome]) => <label key={slug}><input type="checkbox" checked={quais.includes(slug)} onChange={() => { setAssunto(""); mudar(quais, setQuais, slug); }} />{nome}</label>)}</div>
        </fieldset>
        <div className="campos-lista">
          <label>Assunto
            <select value={assunto} disabled={!assuntos.length} onChange={(e) => setAssunto(e.target.value)}>
              <option value="">{assuntos.length ? "Todos" : "Marque só uma matéria"}</option>
              {assuntos.map(([c, [titulo]]) => <option key={c} value={c}>{titulo}</option>)}
            </select>
          </label>
          <label>Quais questões
            <select value={situacao} onChange={(e) => setSituacao(e.target.value)}>{situacoes.map(([v, nome]) => <option key={v} value={v}>{nome}</option>)}</select>
          </label>
          <label>Tamanho da lista
            <select value={total} onChange={(e) => setTotal(+e.target.value)}>{[5, 10, 20, 30].map((n) => <option key={n} value={n}>{n} questões</option>)}</select>
          </label>
        </div>
        <p role="status">{!servem.length ? "Nenhuma questão com essas escolhas. Marque mais matérias ou mude o filtro." : servem.length <= total ? `Só há ${quantas(servem.length)} assim. ${servem.length === 1 ? "Ela entra" : "Todas entram"} na lista.` : `Sorteamos ${total} entre ${servem.length} questões.`}</p>
        <p className="acoes"><button type="submit" className="botao" disabled={!servem.length}>Montar a lista</button></p>
      </form>
    </>
  );
}

function SuaLista({ lista: { q, r }, nomes }) {
  const { imprimir, estado, papel } = useImpressao(q);
  const linhas = q.map(([prova, n]) => {
    const dada = r[chaveDe(prova, n)];
    return { prova, n, nome: provasResolvidas.find((p) => p.id === prova).nome.split(",")[0], assunto: nomes[prova][n - 1], estado: dada && (dada === gabaritoDe(prova, n) ? "certa" : "errada") };
  });
  const feitas = linhas.filter((x) => x.estado).length, certas = linhas.filter((x) => x.estado === "certa").length;
  const proxima = linhas.find((x) => !x.estado);
  return (
    <>
    <section className="sua-lista" aria-labelledby="t-lista">
      <h2 id="t-lista">{proxima ? "Sua lista" : "Lista terminada"}</h2>
      <p>{feitas ? <><strong>{certas === 1 ? "1 acerto" : `${certas} acertos`}</strong> em {quantas(feitas)}{proxima ? `, de ${q.length}` : ""}.</> : `${quantas(q.length)}, nenhuma respondida ainda.`}</p>
      <ol>
        {linhas.map((x) => (
          <li key={chaveDe(x.prova, x.n)} data-r={x.estado}>
            <Link href={endereco([x.prova, x.n])} prefetch={false}><strong>{x.assunto}</strong> <small>{x.nome}, questão{"\u00a0"}{x.n}</small></Link>
            {x.estado && <span>{x.estado === "certa" ? "Acertou" : "Errou"}</span>}
          </li>
        ))}
      </ol>
      <p className="acoes">
        {proxima && <Link href={endereco([proxima.prova, proxima.n])} className="botao">{feitas ? "Continuar" : "Começar"}</Link>}
        <button type="button" className="botao secundario" onClick={() => gravar("lista", null)}>Tirar a lista daqui</button>
        <button type="button" className="botao secundario" onClick={imprimir}>Imprimir</button>
        <span role="status">{estado}</span>
      </p>
    </section>
    {papel}
    </>
  );
}

// Junta numa folha os enunciados das páginas de cada questão, sem as resoluções, e põe o gabarito no fim.
// A folha fica fora da tela, e não com display: none, para o navegador carregar as fontes das fórmulas antes de imprimir.
function useImpressao(q) {
  const folha = useRef(null);
  const [estado, setEstado] = useState("");
  const imprimir = async () => {
    setEstado("Preparando a folha…");
    try {
      if (!folha.current.childElementCount) {
        const paginas = await Promise.all(q.map(async ([prova, n]) => {
          const r = await fetch(`${process.env.NEXT_PUBLIC_BASE}${endereco([prova, n])}/`);
          if (!r.ok) throw new Error(r.status);
          const artigo = new DOMParser().parseFromString(await r.text(), "text/html").querySelector("main article");
          artigo.querySelectorAll("details, .conferir, .acoes, script").forEach((x) => x.remove());
          return artigo;
        }));
        const lista = document.createElement("ol");
        for (const a of paginas) {
          const li = document.createElement("li");
          li.append(...a.childNodes);
          lista.append(li);
        }
        folha.current.replaceChildren(lista);
      }
      await document.fonts.ready;
      setEstado("");
      print();
    } catch {
      setEstado("Não deu para juntar as questões. Confira a internet e tente de novo.");
    }
  };
  return {
    imprimir,
    estado,
    papel: (
      <div className="folha-lista prova-resolvida" aria-hidden="true">
        <p className="titulo">Lista de questões <span>Nome:</span></p>
        <div className="questoes resolvida" ref={folha} />
        <p className="gabarito"><strong>Gabarito</strong> {q.map(([prova, n], i) => <span key={chaveDe(prova, n)}>{i + 1}{"\u00a0"}{gabaritoDe(prova, n)}</span>)}</p>
      </div>
    ),
  };
}

// Embaixo da questão sozinha: a barra da lista, se ela estiver numa, ou as vizinhas da prova.
export function Vizinhas({ prova, n, total }) {
  const lista = useLista();
  const i = lista ? lista.q.findIndex((x) => chaveDe(...x) === chaveDe(prova, n)) : -1;
  const volta = "Anterior", ida = "Próxima";
  if (i >= 0) {
    const antes = lista.q[i - 1], depois = lista.q[i + 1];
    return (
      <nav className="barra-prova barra-lista" aria-label="Sua lista">
        <p><b>{i + 1} de {lista.q.length}</b> <Link href="/resolucoes/lista">Ver a lista</Link></p>
        <div>
          {antes && <Link href={endereco(antes)} className="botao secundario">{volta}</Link>}
          {depois ? <Link href={endereco(depois)} className="botao">{ida}</Link> : <Link href="/resolucoes/lista" className="botao">Resultado</Link>}
        </div>
      </nav>
    );
  }
  return (
    <nav className="acoes virar" aria-label="Outras questões da prova">
      {n > 1 && <Link href={endereco([prova, n - 1])} className="botao secundario"><Seta para="esquerda" />Questão {n - 1}</Link>}
      {n < total && <Link href={endereco([prova, n + 1])} className="botao secundario">Questão {n + 1}<Seta para="direita" /></Link>}
    </nav>
  );
}

// no celular abre o menu de compartilhar; no computador, copia o link
export function Compartilhar({ titulo }) {
  const [feito, setFeito] = useState("");
  useEffect(() => {
    if (!feito) return;
    const t = setTimeout(() => setFeito(""), 4000);
    return () => clearTimeout(t);
  }, [feito]);
  const mandar = async () => {
    const url = location.origin + location.pathname;
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) return await navigator.share({ title: titulo, url });
      await navigator.clipboard.writeText(url);
      setFeito("Link copiado.");
    } catch (e) {
      if (e?.name !== "AbortError") setFeito("Não deu para copiar. Copie o endereço no alto do navegador.");
    }
  };
  return <p className="mandar"><button type="button" className="visto" onClick={mandar}>Mandar esta questão</button> <span role="status">{feito}</span></p>;
}
