import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/besley/wght.css";
import "@fontsource-variable/besley/wght-italic.css";
import "@fontsource-variable/jost/wght.css";
import "./globals.css";
import "./nautica.css";
import "./celeste.css";
import "./movimento.css";
import { Site } from "@/components/Site";

export const metadata = {
  title: { default: "Carta ITA–IME: aulas grátis e resoluções", template: "%s · Carta ITA–IME" },
  description: "Aulas gratuitas do YouTube organizadas por matéria e resoluções de provas do ITA e do IME.",
};

// roda antes da primeira pintura, para a página não piscar em claro
const temaInicial = `try{var t=localStorage.getItem("tema")}catch(e){}document.documentElement.dataset.tema=t||(matchMedia("(prefers-color-scheme: dark)").matches?"escuro":"claro");document.documentElement.dataset.abertura=""`;

export default function Layout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: temaInicial }} />
      </head>
      <body>
        <Site>{children}</Site>
      </body>
    </html>
  );
}
