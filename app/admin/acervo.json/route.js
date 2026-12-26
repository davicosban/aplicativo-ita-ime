import { originais } from "@/data/cartas";

export const dynamic = "force-static";

// as aulas como estão nos arquivos, para a página /admin listar (é o mesmo conteúdo que o site já mostra a todos)
export function GET() {
  return Response.json(Object.values(originais).map((c) => ({
    id: c.id,
    nome: c.nome,
    graus: c.graus.map(({ id, nome }) => ({ id, nome })),
    materias: c.materias.map((m) => ({
      slug: m.slug,
      nome: m.nome,
      topicos: c.topicos(m.slug).map((t) => ({ slug: t.slug, titulo: t.titulo, videos: t.videos.map(({ id, nome, canal, min, grau }) => ({ id, nome, canal, min, grau })) })),
    })),
  })));
}
