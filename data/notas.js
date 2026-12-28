// Anotações por tópico, no navegador: { "carta/materia/topico": { texto, dia } }. Podem ter sido mexidas: confere antes de usar.
import { nomes } from "./nomes";

export const limiteDaNota = 5000;
const chave = /^([a-z]+)\/[a-z0-9-]{1,60}\/[a-z0-9-]{1,80}$/;
const boa = ([k, n]) => nomes.some((c) => c.id === chave.exec(k)?.[1]) && !!n && typeof n.texto === "string" && n.texto.trim().length > 0
  && n.texto.length <= limiteDaNota && Number.isInteger(n.dia) && n.dia > 0 && n.dia <= 1e14;

export const notasValidas = (o) => (o && typeof o === "object" && !Array.isArray(o) ? Object.fromEntries(Object.entries(o).filter(boa).map(([k, { texto, dia }]) => [k, { texto, dia }])) : {});

// dois aparelhos com textos diferentes no mesmo tópico: ficam os dois
export function juntarNotas(a, b) {
  const tudo = { ...b, ...a };
  for (const k of Object.keys(a)) {
    const x = a[k], y = b[k];
    if (!y || x.texto.includes(y.texto)) continue;
    const texto = y.texto.includes(x.texto) ? y.texto : `${x.texto}\n\n${y.texto}`;
    if (texto.length <= limiteDaNota) tudo[k] = { texto, dia: Math.max(x.dia, y.dia) };
    else if (y.dia > x.dia) tudo[k] = y;
  }
  return tudo;
}
