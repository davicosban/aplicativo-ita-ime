// Tempo de estudo registrado pela pessoa. Fica no navegador e pode ter sido mexido: confere antes de usar.
import { nomes } from "./nomes";

export const alvos = [25, 50, 90, 0]; // minutos; 0 é sem tempo marcado
export const maximo = 720;
const slug = (x) => typeof x === "string" && /^[a-z0-9-]{1,80}$/.test(x);
const inteiro = (x, min, max) => Number.isInteger(x) && x >= min && x <= max;
const daCarta = (e) => !!e && typeof e === "object" && nomes.some((c) => c.id === e.carta) && slug(e.materia);

const valido = (e) => daCarta(e) && inteiro(e.dia, 0, 1e14) && inteiro(e.min, 1, maximo);
export const estudosValidos = (lista) => (Array.isArray(lista) ? lista.filter(valido) : []).sort((a, b) => b.dia - a.dia).slice(0, 5000);
export const juntarEstudos = (a, b) => estudosValidos([...new Map([...a, ...b].map((e) => [`${e.carta}|${e.dia}`, e])).values()]);

// relógio em andamento. desde: hora em que voltou a contar, ou null na pausa; antes: segundos já contados
export const relogioValido = (r) => (daCarta(r) && alvos.includes(r.alvo) && inteiro(r.antes, 0, 1e7) && (r.desde === null || inteiro(r.desde, 0, 1e14)) ? r : null);
export const segundos = (r, agora) => r.antes + (r.desde === null ? 0 : Math.max(0, Math.floor((agora - r.desde) / 1000)));

// segunda-feira da semana de "agora", deslocada em semanas
export const segunda = (agora, semanas = 0) => {
  const d = new Date(agora);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7) + 7 * semanas);
};
export const porDia = (lista, inicio) => Array.from({ length: 7 }, (_, i) => {
  const dia = (n) => new Date(inicio.getFullYear(), inicio.getMonth(), inicio.getDate() + n).getTime();
  return lista.filter((e) => e.dia >= dia(i) && e.dia < dia(i + 1)).reduce((n, e) => n + e.min, 0);
});
export const duracao = (min) => (min < 60 ? `${min}\u00a0min` : `${Math.floor(min / 60)}\u00a0h${min % 60 ? `\u00a0${String(min % 60).padStart(2, "0")}` : ""}`);
