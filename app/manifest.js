// Deixa instalar o site no celular. Endereços relativos: valem aqui e no GitHub Pages.
import { marca } from "@/data/endereco";

export const dynamic = "force-static";

export default function manifest() {
  return {
    id: `${process.env.NEXT_PUBLIC_BASE}/`,
    name: `${marca}: aulas grátis para o vestibular`,
    short_name: marca,
    description: "Aulas grátis do YouTube reunidas por tópico, para ITA, IME, provas militares, Fuvest e Enem.",
    lang: "pt-BR",
    start_url: "./",
    scope: "./",
    display: "standalone",
    background_color: "#f6f9f3",
    theme_color: "#f6f9f3",
    icons: [
      { src: "./icone-192.png", sizes: "192x192", type: "image/png" },
      { src: "./icone-512.png", sizes: "512x512", type: "image/png" },
      { src: "./icone-mascara.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
