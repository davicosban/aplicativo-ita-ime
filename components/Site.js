"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, ViewTransition } from "react";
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
  const aceso = carta.menu.map(([href]) => carta.base + href).filter((h) => aqui === h || aqui.startsWith(`${h}/`)).sort((a, b) => b.length - a.length)[0];

  // para que lado a página nova entra: pela ordem das abas; na mesma aba, entrar é avançar e subir é voltar
  const aba = aqui.endsWith("/busca") ? carta.menu.length : carta.menu.findIndex(([href]) => carta.base + href === aceso);
  const antes = useRef(null);
  useLayoutEffect(() => {
    const a = antes.current;
    const passo = a && (aba - a.aba || aqui.split("/").length - a.aqui.split("/").length);
    const mapa = carta.base || "/";
    const materia = (p) => p.startsWith(`${carta.base}/aulas/`);
    if (a && a.aqui !== aqui) document.documentElement.dataset.rumo = a.carta !== carta.id ? "carta"
      : a.aqui === mapa && materia(aqui) ? "aproxima"
      : aqui === mapa && materia(a.aqui) ? "afasta"
      : passo < 0 ? "volta" : "vai";
    antes.current = { aqui, aba, carta: carta.id };
  }, [aqui, aba, carta]);

  return (
    <div className="site" data-carta={carta.id}>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <header className="topo">
        <details key={aqui} className="troca" onKeyDown={(e) => {
          if (e.key !== "Escape" || !e.currentTarget.open) return;
          e.currentTarget.open = false;
          e.currentTarget.firstElementChild.focus();
        }} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false; }}>
          <summary className="marca">
            <span className="oculto">Trocar de carta. Aberta: </span>Carta <span>{carta.nome}</span>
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
        <nav aria-label="Principal">
          {carta.menu.map(([href, nome]) => (
            <Link key={href} href={carta.base + href} aria-current={aceso === carta.base + href ? (aqui === aceso ? "page" : "true") : undefined}>{nome}</Link>
          ))}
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
        <main id="conteudo">{children}</main>
      </ViewTransition>
      <footer className="rodape">
        <p>Projeto independente, sem vínculo com {carta.vinculo}. Os vídeos de aula pertencem aos seus canais.</p>
        <nav aria-label="Cartas">
          {nomes.map((c) => <Link key={c.id} href={c.base || "/"}>Carta {c.nome}</Link>)}
        </nav>
      </footer>
    </div>
  );
}
