import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/besley/wght.css";
import "@fontsource-variable/besley/wght-italic.css";
import "@fontsource-variable/jost/wght.css";
import "@fontsource-variable/overpass/wght.css";
import "./globals.css";
import "./nautica.css";
import "./celeste.css";
import "./inicio.css";
import "./movimento.css";
import "./cidade.css";
import "./cenas.css";
import "./imprimir.css";
import { Site } from "@/components/Site";
import { site } from "@/data/endereco";

export const viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f6f9f3" }, { media: "(prefers-color-scheme: dark)", color: "#111a15" }],
};

export const metadata = {
  appleWebApp: { title: "Cartas" },
  metadataBase: new URL(`${site}/`),
  alternates: { canonical: "./" },
  openGraph: { siteName: "Cartas de estudo", locale: "pt_BR", type: "website", images: [{ url: `${site}/previa.jpg`, width: 1200, height: 630, alt: "Aulas grátis do YouTube, reunidas por tópico: céu da Fuvest, serra do ITA–IME, cidade do Enem e mar das provas militares" }] },
  twitter: { card: "summary_large_image" },
  title: { default: "Cartas de estudo: aulas grátis para o vestibular", template: "%s · Carta ITA–IME" },
  description: "Aulas gratuitas do YouTube reunidas por tópico, da base à prova, para ITA, IME, provas militares, Fuvest e Enem.",
};

// roda antes da primeira pintura, para a página não piscar em claro.
// No Safari (e em todo navegador do iPhone) cada View Transition deixa dezenas de MB presos, até o sistema derrubar a página:
// ali ela fica desligada e "data-leve" faz o deslize com CSS comum
const temaInicial = `try{var t=localStorage.getItem("tema")}catch(e){}document.documentElement.dataset.tema=/^(claro|escuro)$/.test(t)?t:(matchMedia("(prefers-color-scheme: dark)").matches?"escuro":"claro");document.documentElement.dataset.abertura="";if(/^Apple/.test(navigator.vendor)){document.startViewTransition=undefined;document.documentElement.dataset.leve=""}`;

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
