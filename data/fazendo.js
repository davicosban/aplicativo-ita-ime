import { provasResolvidas, respostasValidas } from "./provasresolvidas";

// A prova feita com o relógio na página de resolução: { id, total, fim, r }, ou resta no lugar de fim quando está pausada.
// total e resta em segundos; fim em ms. Fica no navegador e pode ter sido mexido: confere antes de usar.
export function fazendoValido(f) {
  if (!f || typeof f !== "object" || !provasResolvidas.some((p) => p.id === f.id)) return null;
  const pausada = f.resta != null;
  if (!(f.total > 0 && f.total <= 86400) || !(pausada ? f.resta >= 0 && f.resta <= f.total : f.fim > 0 && Number.isFinite(f.fim))) return null;
  return { id: f.id, total: f.total, ...(pausada ? { resta: f.resta } : { fim: f.fim }), r: respostasValidas({ [f.id]: f.r })[f.id] ?? {} };
}

export const restam = (f, agora) => (f.resta ?? Math.min(f.total, Math.max(0, Math.ceil((f.fim - agora) / 1000))));
