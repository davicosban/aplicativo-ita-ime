// Plano de estudos: distribui as aulas pelas semanas até a prova. Funções puras, usadas no navegador.
const DIA = 86400000;
export const LIMITES = { horas: [1, 60], semanas: [1, 104] };

// datas "AAAA-MM-DD" contadas em dias inteiros, sem fuso
const dia = (iso) => Date.parse(`${iso}T00:00:00Z`) / DIA;
const iso = (d) => new Date(d * DIA).toISOString().slice(0, 10);
export const somar = (data, dias) => iso(dia(data) + dias);
export const hojeIso = (d = new Date()) => iso(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DIA);

const dataValida = (x) => /^\d{4}-\d{2}-\d{2}$/.test(x) && Number.isFinite(dia(x)) && iso(dia(x)) === x;
const textos = (l) => Array.isArray(l) && l.every((x) => typeof x === "string");

// o plano fica no navegador e pode ter sido mexido: confere antes de usar
export const valido = (p) => !!p && dataValida(p.inicio) && dataValida(p.prova) && dia(p.prova) > dia(p.inicio)
  && dia(p.prova) - dia(p.inicio) <= LIMITES.semanas[1] * 7
  && p.horas >= LIMITES.horas[0] && p.horas <= LIMITES.horas[1] && [0, 1, 2].includes(p.nivel) && textos(p.materias) && textos(p.fora) && (p.foco === undefined || textos(p.foco));

export const semanasAte = (p) => Math.max(1, Math.ceil((dia(p.prova) - dia(p.inicio)) / 7));

/* conteudo: [{ slug, nome, topicos: [{ slug, titulo, videos: [{ id, nome, canal, min, grau: 0|1|2 }] }] }], vídeos já na ordem de preferência
   plano: { inicio, prova, horas, nivel, materias, fora, foco } (fora: aulas já vistas quando o plano foi feito; foco: matérias com prioridade, opcional) */
export function planejar(conteudo, plano) {
  const total = semanasAte(plano);
  // o fim fica livre para provas antigas
  const revisao = total >= 6 ? Math.max(1, Math.round(total * 0.15)) : 0;
  const semanasDeAula = total - revisao;
  const porSemana = plano.horas * 60;
  const vagas = semanasDeAula * porSemana;

  const foco = new Set(plano.foco);
  // matérias intercaladas: todas começam e terminam mais ou menos juntas; as de prioridade andam na frente
  const topicos = conteudo.filter((m) => plano.materias.includes(m.slug)).flatMap((m) => m.topicos.map((t, i) => ({ m, t, vez: ((i + 0.5) / m.topicos.length) * (foco.has(m.slug) ? 0.7 : 1) }))).sort((a, b) => a.vez - b.vez);

  const usadas = new Set(plano.fora);
  const filas = topicos.map(({ m, t }) => {
    const nivel = foco.has(m.slug) ? Math.max(0, plano.nivel - 1) : plano.nivel; // prioridade começa um nível antes
    const servem = t.videos.filter((v) => v.grau >= nivel);
    // tópico sem aula no nível pedido entra com o que tem de mais avançado
    const teto = Math.max(...t.videos.map((v) => v.grau));
    const videos = servem.length ? servem : t.videos.filter((v) => v.grau === teto);
    // uma aula de cada nível, depois a segunda de cada nível, e assim por diante
    const vez = {};
    return { m, t, escolhidas: [], fila: videos.map((v) => ({ v, n: (vez[v.grau] = (vez[v.grau] ?? -1) + 1) })).sort((a, b) => a.n - b.n || a.v.grau - b.v.grau).map((x) => x.v) };
  });

  let gasto = 0;
  let minimo = 0;
  const semAula = [];
  const rodadas = Math.max(0, ...filas.map((f) => f.fila.length));
  // o tempo é repartido em rodadas de uma aula por tópico; a segunda aula das matérias com prioridade vem antes da segunda das outras
  const naVez = [...filas.filter((f) => foco.has(f.m.slug)), ...filas.filter((f) => !foco.has(f.m.slug))];
  for (let r = 0; r < rodadas; r++) {
    for (const f of naVez) {
      const v = f.fila[r];
      if (!v || usadas.has(v.id)) continue;
      if (r === 0) minimo += v.min;
      if (gasto + v.min > vagas) {
        if (r === 0) semAula.push({ materia: f.m, topico: f.t });
        continue;
      }
      usadas.add(v.id);
      f.escolhidas.push(v);
      gasto += v.min;
    }
  }

  const semanas = Array.from({ length: total }, (_, i) => ({
    n: i + 1, de: somar(plano.inicio, i * 7), ate: iso(Math.min(dia(plano.inicio) + i * 7 + 6, dia(plano.prova) - 1)), min: 0, blocos: [], revisao: i >= semanasDeAula,
  }));
  let corrido = 0; // a aula fica na semana em que cai a metade dela
  for (const f of filas) {
    for (const v of f.escolhidas.sort((a, b) => a.grau - b.grau)) {
      const s = semanas[Math.min(semanasDeAula - 1, Math.floor((corrido + v.min / 2) / porSemana))];
      const ultimo = s.blocos.at(-1);
      if (ultimo?.topico === f.t) ultimo.videos.push(v);
      else s.blocos.push({ materia: f.m, topico: f.t, videos: [v] });
      s.min += v.min;
      corrido += v.min;
    }
  }
  // sobrou semana sem aula antes da revisão: também vai para provas antigas
  for (const s of semanas) if (!s.blocos.length) s.revisao = true;
  return { semanas, semAula, aulas: filas.reduce((n, f) => n + f.escolhidas.length, 0), topicos: filas.filter((f) => f.escolhidas.length).length, minutos: gasto, horasParaTudo: semAula.length ? Math.ceil(minimo / 60 / semanasDeAula) : null };
}

export const semanaDe = (plano, data, total) => Math.min(total, Math.max(1, Math.floor((dia(data) - dia(plano.inicio)) / 7) + 1));

/* As aulas para hoje: as primeiras ainda não vistas até a semana de agora, no tamanho de um dia do plano. Uma sempre entra.
   Devolve também a semana, o total delas e quantas aulas ficaram de semanas anteriores. */
export function aulasDeHoje(conteudo, plano, hoje, vistos) {
  const { semanas } = planejar(conteudo, plano), visto = new Set(vistos);
  const n = semanaDe(plano, hoje, semanas.length);
  const faltam = (l) => l.flatMap((s) => s.blocos.flatMap((b) => b.videos.filter((v) => !visto.has(v.id)).map((v) => ({ ...v, topico: b.topico, materia: b.materia }))));
  const antes = faltam(semanas.slice(0, n - 1)), aulas = [];
  let min = 0;
  for (const v of [...antes, ...faltam([semanas[n - 1]])]) {
    if (aulas.length && (aulas.length === 3 || min + v.min > (plano.horas * 60) / 6)) break;
    aulas.push(v);
    min += v.min;
  }
  return { n, total: semanas.length, aulas, atrasadas: antes.length, revisao: semanas[n - 1].revisao };
}
