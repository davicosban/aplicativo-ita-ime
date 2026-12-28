// As resoluções inteiras, juntas. Arquivo pesado: só para páginas montadas no servidor.
import { ime2019 } from "./ime2019";
import { ime2020 } from "./ime2020";
import { ime2021 } from "./ime2021";
import { ime2022 } from "./ime2022";
import { ime2023 } from "./ime2023";
import { ime2024 } from "./ime2024";
import { ime2025 } from "./ime2025";
import { ime2026 } from "./ime2026";
import { ita2019 } from "./ita2019";
import { ita2020 } from "./ita2020";
import { ita2021 } from "./ita2021";
import { ita2022 } from "./ita2022";
import { ita2023 } from "./ita2023";
import { ita2024 } from "./ita2024";
import { ita2025 } from "./ita2025";
import { ita2026 } from "./ita2026";
import { ita2027 } from "./ita2027";
import { materias } from "./materias";
import { topicos } from "./topicos";

export const questoesResolvidas = [
  { id: "ita-2027", nome: "ITA 2027", questoes: ita2027 },
  { id: "ita-2026", nome: "ITA 2026", questoes: ita2026 },
  { id: "ita-2025", nome: "ITA 2025", questoes: ita2025 },
  { id: "ita-2024", nome: "ITA 2024", questoes: ita2024 },
  { id: "ita-2023", nome: "ITA 2023", questoes: ita2023 },
  { id: "ita-2022", nome: "ITA 2022", questoes: ita2022 },
  { id: "ita-2021", nome: "ITA 2021", questoes: ita2021 },
  { id: "ita-2020", nome: "ITA 2020", questoes: ita2020 },
  { id: "ita-2019", nome: "ITA 2019", questoes: ita2019 },
  { id: "ime-2025-2026", nome: "IME 2025-2026", questoes: ime2026 },
  { id: "ime-2024-2025", nome: "IME 2024-2025", questoes: ime2025 },
  { id: "ime-2023-2024", nome: "IME 2023-2024", questoes: ime2024 },
  { id: "ime-2022-2023", nome: "IME 2022-2023", questoes: ime2023 },
  { id: "ime-2021-2022", nome: "IME 2021-2022", questoes: ime2022 },
  { id: "ime-2020-2021", nome: "IME 2020-2021", questoes: ime2021 },
  { id: "ime-2019-2020", nome: "IME 2019-2020", questoes: ime2020 },
  { id: "ime-2018-2019", nome: "IME 2018-2019", questoes: ime2019 },
];

// as questões de prova de um tópico de aula, por prova
export const resolvidasDoTopico = (materia, topico) => questoesResolvidas
  .map(({ id, nome, questoes }) => ({ id, nome, lista: questoes.filter((g) => g.materia === materia).flatMap((g) => g.questoes).filter((q) => q.topico === topico) }))
  .filter((p) => p.lista.length);

// os assuntos que já caíram, por matéria, do que mais apareceu ao que menos apareceu
export const assuntosQueCairam = () => materias.map((m) => ({
  ...m,
  assuntos: topicos(m.slug)
    .map((t) => ({ slug: t.slug, titulo: t.titulo, provas: resolvidasDoTopico(m.slug, t.slug) }))
    .map((t) => ({ ...t, quantas: t.provas.reduce((n, p) => n + p.lista.length, 0) }))
    .filter((t) => t.quantas)
    .sort((a, b) => b.quantas - a.quantas),
})).filter((m) => m.assuntos.length);

// o texto de apoio vale para as questões que ele cita: "Questões 25 a 30", "As questões 13, 14 e 22"
export const contextoDe = (id, materia, n) => {
  const lista = questoesResolvidas.find((p) => p.id === id).questoes.find((g) => g.materia === materia).questoes;
  return lista.filter((q) => q.texto && q.n <= n).findLast((q) => {
    const faixa = q.texto.match(/[Qq]uestões (\d+) a (\d+)/);
    if (faixa) return n >= +faixa[1] && n <= +faixa[2];
    return (q.texto.match(/[Qq]uestões ((?:\d+(?:, | e )?)+)/)?.[1].match(/\d+/g) ?? [q.n]).map(Number).includes(n);
  })?.texto;
};

// só o assunto de cada questão, para o navegador contar os erros: provas = { "ita-2027": ["fisica/optica", ...] }
export const assuntosDasProvas = () => {
  const provas = Object.fromEntries(questoesResolvidas.map(({ id, questoes }) => [id, questoes.flatMap((g) => g.questoes.map((q) => `${g.materia}/${q.topico}`))]));
  const usados = new Set(Object.values(provas).flat());
  const titulos = Object.fromEntries(materias.flatMap((m) => topicos(m.slug).map((t) => [`${m.slug}/${t.slug}`, [t.titulo, m.nome]])).filter(([c]) => usados.has(c)));
  return { provas, titulos };
};
