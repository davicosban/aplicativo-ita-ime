// Caderno de erros da pessoa. Fica no navegador e pode ter sido mexido: confere antes de usar.
import { nomes } from "./nomes";

const DIA = 864e5;
// dias até a próxima revisão; depois da última, o erro sai da fila
export const intervalos = [1, 7, 30];
export const limite = { texto: 600, origem: 80, itens: 2000 };

const texto = (x, max) => typeof x === "string" && x.trim().length > 0 && x.length <= max;
const slug = (x) => typeof x === "string" && /^[a-z0-9-]{1,80}$/.test(x);
const hora = (x) => Number.isInteger(x) && x >= 0 && x <= 1e14;

const valido = (e) => !!e && typeof e === "object" && nomes.some((c) => c.id === e.carta) && slug(e.materia) && slug(e.topico) && texto(e.texto, limite.texto)
  && (e.origem === "" || texto(e.origem, limite.origem)) && hora(e.dia) && hora(e.rever) && Number.isInteger(e.etapa) && e.etapa >= 0 && e.etapa <= intervalos.length;

export const errosValidos = (lista) => (Array.isArray(lista) ? lista.filter(valido) : []).sort((a, b) => a.rever - b.rever || a.dia - b.dia).slice(0, limite.itens);

// a revisão vale a partir da meia-noite do dia marcado, não da hora em que a pessoa anotou
export const meiaNoite = (ms, dias = 0) => {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + dias).getTime();
};
export const novoErro = (dados, agora) => ({ ...dados, dia: agora, etapa: 0, rever: meiaNoite(agora, intervalos[0]) });
export const revisto = (e, acertou, agora) => {
  const etapa = acertou ? e.etapa + 1 : 0;
  return { ...e, etapa, rever: etapa < intervalos.length ? meiaNoite(agora, intervalos[etapa]) : meiaNoite(agora) };
};
export const aprendido = (e) => e.etapa >= intervalos.length;
export const paraRever = (e, agora) => !aprendido(e) && e.rever <= agora;
export const diasAte = (e, agora) => Math.round((meiaNoite(e.rever) - meiaNoite(agora)) / DIA);

// de dois aparelhos, fica a versão que foi mais longe
export const juntarErros = (a, b) => {
  const m = new Map();
  for (const e of [...a, ...b]) {
    const k = `${e.carta}|${e.dia}`;
    if (!m.has(k) || e.rever > m.get(k).rever) m.set(k, e);
  }
  return errosValidos([...m.values()]);
};
