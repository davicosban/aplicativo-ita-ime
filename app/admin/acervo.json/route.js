import { acervo } from "@/data/cartas";

export const dynamic = "force-static";

const enxuta = (lista) => lista.map(({ id, nome, canal, min, grau }) => ({ id, nome, canal, min, grau }));

// as aulas como estão nos arquivos, para a página /admin listar (é o mesmo conteúdo que o site já mostra a todos)
export function GET() {
  return Response.json(acervo.map((c) => ({
    ...c,
    graus: c.graus.map(({ id, nome }) => ({ id, nome })),
    materias: c.materias.map((m) => ({
      ...m,
      auloes: enxuta(m.auloes),
      topicos: m.topicos.map((t) => ({ slug: t.slug, titulo: t.titulo, videos: enxuta(t.videos), playlists: enxuta(t.playlists) })),
    })),
  })));
}
