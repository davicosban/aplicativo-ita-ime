import Link from "next/link";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";

export const metadata = {
  title: { default: "Carta ITA–IME: aulas grátis e resoluções", template: "%s · Carta ITA–IME" },
  description: "Aulas gratuitas do YouTube organizadas por matéria e resoluções de provas do ITA e do IME.",
};

export default function Layout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="pular" href="#conteudo">Pular para o conteúdo</a>
        <header className="topo">
          <Link href="/" className="marca">Carta <span>ITA–IME</span></Link>
          <nav>
            <Link href="/aulas">Aulas</Link>
            <Link href="/resolucoes">Resoluções</Link>
          </nav>
        </header>
        <main id="conteudo">{children}</main>
        <footer className="rodape">
          Projeto independente, sem vínculo com o ITA ou o IME. Os vídeos de aula pertencem aos seus canais.
        </footer>
      </body>
    </html>
  );
}
