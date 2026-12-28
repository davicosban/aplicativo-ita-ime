import { site } from "@/data/endereco";

// migalhas para os buscadores: Carta › Aulas › Matéria › Tópico. passos: [nome, caminho]
export function Caminho({ passos }) {
  const dados = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: passos.map(([name, caminho], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site}${caminho === "/" ? "" : caminho}/` })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, "\\u003c") }} />;
}
