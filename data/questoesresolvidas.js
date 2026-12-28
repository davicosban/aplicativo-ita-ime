// As resoluções inteiras, juntas. Arquivo pesado: só para páginas montadas no servidor.
import { ime2023 } from "./ime2023";
import { ime2024 } from "./ime2024";
import { ime2025 } from "./ime2025";
import { ime2026 } from "./ime2026";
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
  { id: "ime-2025-2026", nome: "IME 2025-2026", questoes: ime2026 },
  { id: "ime-2024-2025", nome: "IME 2024-2025", questoes: ime2025 },
  { id: "ime-2023-2024", nome: "IME 2023-2024", questoes: ime2024 },
  { id: "ime-2022-2023", nome: "IME 2022-2023", questoes: ime2023 },
];

// as questões de prova de um tópico de aula, por prova
export const resolvidasDoTopico = (materia, topico) => questoesResolvidas
  .map(({ id, nome, questoes }) => ({ id, nome, lista: questoes.filter((g) => g.materia === materia).flatMap((g) => g.questoes).filter((q) => q.topico === topico) }))
  .filter((p) => p.lista.length);

// só o assunto de cada questão, para o navegador contar os erros: provas = { "ita-2027": ["fisica/optica", ...] }
export const assuntosDasProvas = () => {
  const provas = Object.fromEntries(questoesResolvidas.map(({ id, questoes }) => [id, questoes.flatMap((g) => g.questoes.map((q) => `${g.materia}/${q.topico}`))]));
  const usados = new Set(Object.values(provas).flat());
  const titulos = Object.fromEntries(materias.flatMap((m) => topicos(m.slug).map((t) => [`${m.slug}/${t.slug}`, [t.titulo, m.nome]])).filter(([c]) => usados.has(c)));
  return { provas, titulos };
};
