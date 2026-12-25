import Link from "next/link";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import { BotaoTema } from "@/components/BotaoTema";

export const metadata = {
  title: { default: "Carta ITA–IME: aulas grátis e resoluções", template: "%s · Carta ITA–IME" },
  description: "Aulas gratuitas do YouTube organizadas por matéria e resoluções de provas do ITA e do IME.",
};

// roda antes da primeira pintura, para a página não piscar em claro
const temaInicial = `try{var t=localStorage.getItem("tema")}catch(e){}document.documentElement.dataset.tema=t||(matchMedia("(prefers-color-scheme: dark)").matches?"escuro":"claro")`;

export default function Layout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: temaInicial }} />
      </head>
      <body>
        <a className="pular" href="#conteudo">Pular para o conteúdo</a>
        <header className="topo">
          <Link href="/" className="marca">Carta <span>ITA–IME</span></Link>
          <nav>
            <Link href="/aulas">Aulas</Link>
            <Link href="/provas">Provas</Link>
            <Link href="/resolucoes">Resoluções</Link>
          </nav>
          <div className="ferramentas">
            <Link href="/busca" className="icone" aria-label="Buscar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.8-3.8" />
              </svg>
            </Link>
            <BotaoTema />
          </div>
        </header>
        <main id="conteudo">{children}</main>
        <footer className="rodape">
          Projeto independente, sem vínculo com o ITA ou o IME. Os vídeos de aula pertencem aos seus canais.
        </footer>
      </body>
    </html>
  );
}
