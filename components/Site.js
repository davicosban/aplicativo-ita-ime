"use client";
import Link from "next/link";
import { marca } from "@/data/endereco";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, ViewTransition } from "react";
import { cartaDaPagina, nomes, rota } from "@/data/nomes";
import { BotaoTema } from "./BotaoTema";
import { Instalar } from "./Instalar";
import { SemInternet } from "./SemInternet";
import { animarLeve } from "./leve";

// cartas cuja abertura já tocou nesta visita
const abertas = new Set();

// Cabeçalho e rodapé: seguem a carta da página aberta.
export function Site({ children }) {
  const aqui = usePathname().replace(/\/$/, "") || "/";
  const carta = cartaDaPagina(aqui);
  // a abertura toca uma vez por carta: na primeira vez que a página inicial dela aparece
  useLayoutEffect(() => {
    const inicio = aqui === carta.inicio;
    document.documentElement.toggleAttribute("data-abertura", inicio && !abertas.has(carta.id));
    if (inicio) return () => abertas.add(carta.id);
  }, [aqui, carta]);
  // o item mais específico vence: em /aulas/auloes acende só "Aulões"
  const aceso = carta.menu.map(([caminho]) => rota(carta, caminho)).filter((h) => aqui === h || (h !== carta.inicio && aqui.startsWith(`${h}/`))).sort((a, b) => b.length - a.length)[0];

  // para que lado a página nova entra: pela ordem das abas. Na mesma aba, abrir é "entra" e subir é "sai"; entre vizinhos, vale a seta clicada
  const aba = aqui.endsWith("/busca") ? carta.menu.length : carta.menu.findIndex(([caminho]) => rota(carta, caminho) === aceso);
  const antes = useRef(null);
  const folha = useRef(null);
  const rolagem = useRef(0);
  const seta = useRef(null);
  useLayoutEffect(() => {
    const a = antes.current;
    const nivel = a && aqui.split("/").length - a.aqui.split("/").length;
    const mapa = carta.inicio;
    // só há zoom para a matéria tocada no próprio mapa; por outro caminho (Aulões, tabela, voltar do navegador) a página desliza
    const mirada = (p) => document.documentElement.dataset.mira?.endsWith(p);
    if (a && a.aqui !== aqui) document.documentElement.dataset.rumo = a.carta !== carta.id ? "carta"
      : a.aqui === mapa && mirada(aqui) ? "aproxima"
      : aqui === mapa && mirada(a.aqui) ? "afasta"
      : a.aba !== aba ? (aba < a.aba ? "volta" : "vai")
      : nivel ? (nivel < 0 ? "sai" : "entra")
      : seta.current === "esquerda" ? "volta" : "vai";
    document.documentElement.dataset.destino = carta.id;
    const traco = document.querySelector(".topo nav a[aria-current]");
    antes.current = { aqui, aba, carta: carta.id, folha: folha.current, traco };
    if (!("leve" in document.documentElement.dataset) || !a?.folha || a.aqui === aqui) return;
    return animarLeve({ velha: a.folha, nova: folha.current, rolagem: rolagem.current, rumo: document.documentElement.dataset.rumo, carta: a.carta, abaVelha: a.traco, abaNova: traco });
  }, [aqui, aba, carta]);

  // a barra do navegador (ou do celular, com o site instalado) acompanha a cor da carta e o tema
  useEffect(() => {
    const raiz = document.documentElement;
    const pintar = () => {
      const cor = getComputedStyle(raiz).getPropertyValue("--folha").trim();
      if (cor) document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", cor));
    };
    pintar();
    const olho = new MutationObserver(pintar);
    olho.observe(raiz, { attributeFilter: ["data-tema"] });
    return () => olho.disconnect();
  }, [carta]);

  // onde a página estava antes de o Next voltar ao topo
  useEffect(() => {
    const anotar = () => { rolagem.current = scrollY; };
    anotar();
    addEventListener("scroll", anotar, { passive: true });
    return () => removeEventListener("scroll", anotar);
  }, []);

  // durante a animação o navegador não entrega o clique a nada da página: encerra a animação e repete o clique
  useEffect(() => {
    if (!document.startViewTransition) return;
    const original = document.startViewTransition;
    let atual = null;
    document.startViewTransition = function (...args) {
      const t = (atual = original.apply(document, args));
      t.ready.catch(() => {}); // interrompida antes de começar
      t.finished.finally(() => atual === t && (atual = null));
      return t;
    };
    const clicar = (e) => {
      if (!atual || !e.isTrusted || e.target.closest("a, button, summary, input, select")) return;
      const { clientX, clientY, ctrlKey, metaKey, shiftKey } = e;
      const t = atual;
      t.ready.then(() => t.skipTransition(), () => {}); // antes de estar pronta, o React registraria a interrupção como erro
      t.finished.finally(() => requestAnimationFrame(() => document.elementFromPoint(clientX, clientY)?.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true, view: window, clientX, clientY, ctrlKey, metaKey, shiftKey }))));
    };
    addEventListener("click", clicar, true);
    return () => {
      document.startViewTransition = original;
      removeEventListener("click", clicar, true);
    };
  }, []);

  // a página do autor não faz parte de carta nenhuma e não tem link em lugar nenhum
  if (aqui === "/admin") return <div className="site">{children}</div>;

  return (
    <div className="site" data-carta={carta.id} onClickCapture={(e) => { seta.current = e.target.closest("[data-para]")?.dataset.para; }}>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <header className="topo">
        <div className="qual">
        <Link href={carta.inicio} className="marca" title={carta.nome && "Ir para o início desta carta"}>
          {!carta.nome && <svg viewBox="40 100 432 312" width="34" height="25" fill="none" stroke="currentColor" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M66 330 116 206 152 330 206 206 272 384 446 128" /></svg>}
          <span>{carta.nome ? <>Carta <b>{carta.nome}</b></> : marca}</span>
        </Link>
        {carta.nome && <details key={aqui} className="troca" onKeyDown={(e) => {
          if (e.key !== "Escape" || !e.currentTarget.open) return;
          e.currentTarget.open = false;
          e.currentTarget.firstElementChild.focus();
        }} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false; }}>
          <summary title="Trocar de carta">
            <span className="oculto">Trocar de carta</span>
            <svg viewBox="0 0 12 8" width="12" height="8" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m1 1.5 5 5 5-5" /></svg>
          </summary>
          <ul>
            {nomes.map((c) => (
              <li key={c.id}>
                <Link href={c.inicio} aria-current={aqui === c.inicio ? "page" : c === carta ? "true" : undefined}>
                  <strong>Carta {c.nome}</strong>{c.resumo}
                </Link>
              </li>
            ))}
            <li><Link href="/"><strong>Todas as cartas</strong>Página inicial do site</Link></li>
          </ul>
        </details>}
        </div>
        {carta.nome && <nav aria-label="Principal">
          {carta.menu.map(([caminho, nome]) => {
            const href = rota(carta, caminho);
            return (
              <Link key={href} href={href} className={caminho ? undefined : "inicio"} aria-current={aceso === href ? (aqui === aceso ? "page" : "true") : undefined}>
                {!caminho && <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true"><path d="M4 11.5 12 4l8 7.5V20h-5.5v-5.5h-5V20H4Z" /></svg>}
                <span>{nome}</span>
              </Link>
            );
          })}
        </nav>}
        <div className="ferramentas">
          {carta.nome && <Link href={`${carta.base}/busca`} className="icone" aria-label="Buscar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.8-3.8" />
            </svg>
          </Link>}
          <BotaoTema />
        </div>
      </header>
      <ViewTransition key={aqui} enter="pagina" exit="pagina" default="none">
        {/* o rodapé desliza junto: parado, ele cobriria a página que está saindo */}
        <div className="deslize" ref={folha}>
        <main id="conteudo">{children}</main>
      <footer className="rodape">
        <p>{marca} é um projeto independente, sem vínculo com {carta.vinculo}. Os vídeos tocam no player do YouTube: as visualizações e a monetização são do dono de cada canal.</p>
        <nav aria-label="Cartas">
          {carta.nome && <Link href="/">Todas as cartas</Link>}
          {nomes.map((c) => <Link key={c.id} href={c.inicio}>Carta {c.nome}</Link>)}
        </nav>
        <nav aria-label="Avisos legais">
          <Link href={`${carta.base}/termos`}>Termos de uso</Link>
          <Link href={`${carta.base}/privacidade`}>Privacidade</Link>
          <Link href={`${carta.base}/privacidade#cookies`}>Cookies</Link>
          <Link href={`${carta.base}/direitos-autorais`}>Direitos autorais</Link>
          <Instalar />
        </nav>
      </footer>
        </div>
      </ViewTransition>
      <SemInternet />
    </div>
  );
}
