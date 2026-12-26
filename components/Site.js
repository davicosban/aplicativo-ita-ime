"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, ViewTransition } from "react";
import { cartaDaPagina, nomes } from "@/data/nomes";
import { BotaoTema } from "./BotaoTema";

// cartas cuja abertura já tocou nesta visita
const abertas = new Set();

// Cabeçalho e rodapé: seguem a carta da página aberta.
export function Site({ children }) {
  const aqui = usePathname().replace(/\/$/, "") || "/";
  const carta = cartaDaPagina(aqui);
  // a abertura toca uma vez por carta: na primeira vez que a página inicial dela aparece
  useLayoutEffect(() => {
    const inicio = aqui === (carta.base || "/");
    document.documentElement.toggleAttribute("data-abertura", inicio && !abertas.has(carta.id));
    if (inicio) return () => abertas.add(carta.id);
  }, [aqui, carta]);
  // o item mais específico vence: em /aulas/auloes acende só "Aulões"
  const aceso = carta.menu.map(([href]) => carta.base + href || "/").filter((h) => aqui === h || (h !== (carta.base || "/") && aqui.startsWith(`${h}/`))).sort((a, b) => b.length - a.length)[0];

  // para que lado a página nova entra: pela ordem das abas. Na mesma aba, abrir é "entra" e subir é "sai"; entre vizinhos, vale a seta clicada
  const aba = aqui.endsWith("/busca") ? carta.menu.length : carta.menu.findIndex(([href]) => (carta.base + href || "/") === aceso);
  const antes = useRef(null);
  const folha = useRef(null);
  const rolagem = useRef(0);
  const seta = useRef(null);
  useLayoutEffect(() => {
    const a = antes.current;
    const nivel = a && aqui.split("/").length - a.aqui.split("/").length;
    const mapa = carta.base || "/";
    const materia = (p) => p.startsWith(`${carta.base}/aulas/`);
    if (a && a.aqui !== aqui) document.documentElement.dataset.rumo = a.carta !== carta.id ? "carta"
      : a.aqui === mapa && materia(aqui) ? "aproxima"
      : aqui === mapa && materia(a.aqui) ? "afasta"
      : a.aba !== aba ? (aba < a.aba ? "volta" : "vai")
      : nivel ? (nivel < 0 ? "sai" : "entra")
      : seta.current === "esquerda" ? "volta" : "vai";
    document.documentElement.dataset.destino = carta.id;
    const folhaAntiga = a?.folha;
    antes.current = { aqui, aba, carta: carta.id, folha: folha.current };
    // sem View Transition: a página que o React acabou de tirar volta por um instante, só para sair deslizando
    if (!("leve" in document.documentElement.dataset) || !folhaAntiga || a.aqui === aqui || a.carta !== carta.id) return;
    const saindo = document.createElement("div");
    saindo.className = "saindo";
    saindo.inert = true;
    folhaAntiga.querySelectorAll("iframe").forEach((v) => v.remove());
    folhaAntiga.style.top = `${folha.current.offsetTop - rolagem.current}px`;
    saindo.append(folhaAntiga);
    folha.current.after(saindo);
    const tirar = () => saindo.remove();
    const prazo = setTimeout(tirar, 450);
    return () => { clearTimeout(prazo); tirar(); };
  }, [aqui, aba, carta]);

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
      t.skipTransition();
      t.finished.finally(() => requestAnimationFrame(() => document.elementFromPoint(clientX, clientY)?.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true, view: window, clientX, clientY, ctrlKey, metaKey, shiftKey }))));
    };
    addEventListener("click", clicar, true);
    return () => {
      document.startViewTransition = original;
      removeEventListener("click", clicar, true);
    };
  }, []);

  return (
    <div className="site" data-carta={carta.id} onClickCapture={(e) => { seta.current = e.target.closest("[data-para]")?.dataset.para; }}>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <header className="topo">
        <div className="qual">
        <Link href={carta.base || "/"} className="marca" title="Ir para o início desta carta">
          <span>Carta <b>{carta.nome}</b></span>
        </Link>
        <details key={aqui} className="troca" onKeyDown={(e) => {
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
                <Link href={c.base || "/"} aria-current={aqui === (c.base || "/") ? "page" : c === carta ? "true" : undefined}>
                  <strong>Carta {c.nome}</strong>{c.resumo}
                </Link>
              </li>
            ))}
          </ul>
        </details>
        </div>
        <nav aria-label="Principal">
          {carta.menu.map(([caminho, nome]) => {
            const href = carta.base + caminho || "/";
            return (
              <Link key={href} href={href} className={caminho ? undefined : "inicio"} aria-current={aceso === href ? (aqui === aceso ? "page" : "true") : undefined}>
                {!caminho && <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true"><path d="M4 11.5 12 4l8 7.5V20h-5.5v-5.5h-5V20H4Z" /></svg>}
                <span>{nome}</span>
              </Link>
            );
          })}
        </nav>
        <div className="ferramentas">
          <Link href={`${carta.base}/busca`} className="icone" aria-label="Buscar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.8-3.8" />
            </svg>
          </Link>
          <BotaoTema />
        </div>
      </header>
      <ViewTransition key={aqui} enter="pagina" exit="pagina" default="none">
        {/* o rodapé desliza junto: parado, ele cobriria a página que está saindo */}
        <div className="deslize" ref={folha}>
        <main id="conteudo">{children}</main>
      <footer className="rodape">
        <p>Projeto independente, sem vínculo com {carta.vinculo}. Os vídeos tocam no player do YouTube: as visualizações e a monetização são do dono de cada canal.</p>
        <nav aria-label="Cartas">
          {nomes.map((c) => <Link key={c.id} href={c.base || "/"}>Carta {c.nome}</Link>)}
        </nav>
        <nav aria-label="Avisos legais">
          <Link href={`${carta.base}/termos`}>Termos de uso</Link>
          <Link href={`${carta.base}/privacidade`}>Privacidade</Link>
          <Link href={`${carta.base}/privacidade#cookies`}>Cookies</Link>
          <Link href={`${carta.base}/direitos-autorais`}>Direitos autorais</Link>
        </nav>
      </footer>
        </div>
      </ViewTransition>
    </div>
  );
}
