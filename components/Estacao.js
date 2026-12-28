import { linhaDe } from "./linhas";

// Estação da linha: o disco branco com o anel da cor do dia e o desenho da matéria.
const desenhos = {
  redacao: "M12.15 20.7 21.45 11.2l-2.8-2.7-9.2 9.3-.9 3.7ZM16.85 10.3l2.8 2.8",
  portugues: "M8.5 10h13v8.5h-6.5L11.5 22v-3.5h-3ZM12 13h6M12 15.7h4",
  artes: "M9 9.5q6 2 12 0v5.5q-1 6-6 7-5-1-6-7ZM12 13.6h1.6M16.4 13.6H18M12.3 17q2.7 2.3 5.4 0",
  linguas: "M15 8a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM8 15h14M15 8c-4.5 4-4.5 10 0 14M15 8c4.5 4 4.5 10 0 14",
  historia: "M9 12.5 15 8.5l6 4ZM10.5 13v6M15 13v6M19.5 13v6M9 21h12",
  geografia: "M9 10.5l4-1.5 4 1.5 4-1.5v10.5L17 21l-4-1.5L9 21ZM13 9v10.5M17 10.5V21",
  filosofia: "M15 8a5 5 0 0 0-2.7 9.2V19h5.4v-1.8A5 5 0 0 0 15 8ZM13 21.8h4",
  matematica: "M9 21V9l12 12ZM12 18v-2.5l2.5 2.5Z",
  fisica: "M15 11.5c4.7 0 7.8 1.6 7.8 3.5s-3.1 3.5-7.8 3.5S7.2 16.9 7.2 15s3.1-3.5 7.8-3.5ZM12 13.2c2.3-4 5.2-6.1 6.9-5.2s1.4 4.7-.9 8.7-5.2 6.1-6.9 5.2-1.4-4.7.9-8.7Z",
  quimica: "M13 8.5h4M13.7 8.5V13L9.5 20.2q-.6 1.3.9 1.3h9.2q1.5 0 .9-1.3L16.3 13V8.5M11.5 17.5h7",
  biologia: "M9.5 20.5C8.5 13 13 9 21 9c.3 8-3.5 12.5-10 11.5M9 22c2-4.5 4.5-7 8-9",
};

export function Estacao({ materia, ...resto }) {
  return (
    <svg className="estacao" data-linha={linhaDe(materia)?.id} viewBox="0 0 30 30" width="34" height="34" aria-hidden="true" {...resto}>
      <circle cx="15" cy="15" r="13" />
      {desenhos[materia] ? <path d={desenhos[materia]} /> : <path d="M9 11h12M9 15h12M9 19h12" />}
    </svg>
  );
}
