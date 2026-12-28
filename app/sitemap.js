import { temBiologia, temGeografia } from "@/data/pratica";
import { cartas } from "@/data/cartas";
import { formulasDe } from "@/data/formulas";
import { temRedacao } from "@/data/redacao";
import { temConicas } from "@/data/conicas";
import { temTempo } from "@/data/tempo";
import { baralhosDe } from "@/data/baralhos";
import { provasResolvidas } from "@/data/provasresolvidas";
import { assuntosQueCairam } from "@/data/questoesresolvidas";
import { resolucoes } from "@/data/resolucoes";
import { resolvidas } from "@/data/resolvidas";
import { site } from "@/data/endereco";

export const dynamic = "force-static";

export default function sitemap() {
  const caminhos = ["/", "/resolucoes", "/resolucoes/por-assunto", "/resolucoes/erradas", "/resolucoes/lista", ...provasResolvidas.map((p) => `/resolucoes/${p.id}`), ...provasResolvidas.flatMap((p) => Array.from(p.gabarito, (_, i) => `/resolucoes/${p.id}/${i + 1}`)), ...assuntosQueCairam().flatMap((m) => m.assuntos.map((t) => `/resolucoes/por-assunto/${m.slug}/${t.slug}`)), ...resolucoes.filter((r) => r.publicada && r.gratis && resolvidas[r.id]).map((r) => `/resolucoes/${r.id}`)];
  for (const c of Object.values(cartas)) {
    caminhos.push(c.inicio, ...["/aulas", "/aulas/auloes", "/aulas/plano", "/aulas/hoje", "/aulas/diagnostico", "/aulas/progresso", "/aulas/erros", "/aulas/estudo", "/aulas/anotacoes", "/aulas/desafio-do-dia", "/aulas/treino-de-portugues", "/aulas/treino-de-ingles", "/aulas/treino-de-contas", "/aulas/treino-de-fisica", "/aulas/treino-de-matematica", "/aulas/treino-de-quimica", ...(temBiologia(c) ? ["/aulas/treino-de-biologia", "/aulas/cruzamentos"] : []), ...(temGeografia(c) ? ["/aulas/treino-de-geografia"] : []), "/aulas/balanceamento", "/aulas/fichas", ...baralhosDe(c).map((b) => `/aulas/fichas/${b.id}`), "/aulas/formulas", "/aulas/formulas/tabela-periodica", "/aulas/formulas/unidades", "/aulas/formulas/graficos", "/aulas/formulas/simulacoes", "/aulas/simulacoes", ...c.materias.map((m) => `/aulas/simulacoes/${m.slug}`), "/aulas/formulas/titulacao", "/aulas/formulas/circulo-trigonometrico", ...(temConicas(c) ? ["/aulas/formulas/conicas"] : []), ...(temTempo(c) ? ["/aulas/linha-do-tempo", "/aulas/treino-de-historia"] : []), ...(temRedacao(c) ? ["/aulas/treino-de-redacao"] : []), ...formulasDe(c).map((m) => `/aulas/formulas/${m.slug}`), "/provas", "/simulado"].map((p) => c.base + p));
    for (const m of c.materias) caminhos.push(`${c.base}/aulas/${m.slug}`, ...c.topicos(m.slug).map((t) => `${c.base}/aulas/${m.slug}/${t.slug}`));
  }
  return caminhos.map((p) => ({ url: `${site}${p === "/" ? "" : p}/` }));
}
