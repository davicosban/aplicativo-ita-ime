import { materias } from "@/data/materias";
import { cartas } from "@/data/cartas";
import { linhas } from "./linhas";

const linha = (lista, ordem) => ordem.map((slug, i) => {
  const m = lista.find((x) => x.slug === slug);
  return `${i ? "L" : "M"}${m.x},${m.y}`;
}).join("");

export const ordem = {
  ita: ["portugues", "matematica", "fisica", "quimica", "ingles"],
  militares: ["portugues", "matematica", "fisica", "ingles", "quimica", "historia", "geografia"],
};

const caminho = { ita: linha(materias, ordem.ita), militares: linha(cartas.militares.materias, ordem.militares) };

function Rosa({ cx, cy, r }) {
  const p = (ang, raio) => `${(cx + raio * Math.sin((ang * Math.PI) / 180)).toFixed(1)},${(cy - raio * Math.cos((ang * Math.PI) / 180)).toFixed(1)}`;
  const marcas = Array.from({ length: 72 }, (_, i) => i * 5).map((a) => `M${p(a, r)}L${p(a, r - (a % 30 ? (a % 10 ? 5 : 9) : 16))}`).join("");
  const pontas = [0, 90, 180, 270].map((a) => `M${p(a, r - 20)}L${p(a + 45, r * 0.16)}L${cx},${cy}Z`).join("");
  return (
    <g className="rosa">
      <circle cx={cx} cy={cy} r={r} />
      <circle cx={cx} cy={cy} r={r - 24} />
      <path d={marcas} />
      <path className="agulha" d={pontas} style={{ transformOrigin: `${cx}px ${cy}px` }} />
    </g>
  );
}

// Enem: uma linha por dia de prova, com contorno, sobre a planta da cidade
export function Linhas() {
  return (
    <svg className="rota" viewBox="0 0 2200 1400" aria-hidden="true">
      <mask id="percurso" maskUnits="userSpaceOnUse" x="0" y="0" width="2200" height="1400">
        {linhas.map((l) => <path key={l.id} className="percurso" d={l.d} pathLength="1" />)}
      </mask>
      <g className="linhas">
        {linhas.map((l) => <g key={l.id} data-linha={l.id}><path className="contorno" d={l.d} /><path className="trilho" d={l.d} /></g>)}
      </g>
    </svg>
  );
}

// Fica dentro da caixa do desenho de fundo e usa as mesmas coordenadas. A máscara descobre o tracejado na abertura.
export function Rota({ carta }) {
  const caixa = carta === "ita" ? [0, -1600, 1600, 8800] : [0, 0, 2200, 1400];
  const [x, y, width, height] = caixa;
  return (
    <svg className="rota" viewBox={caixa.join(" ")} aria-hidden="true">
      <mask id="percurso" maskUnits="userSpaceOnUse" x={x} y={y} width={width} height={height}>
        <path className="percurso" d={caminho[carta]} pathLength="1" />
      </mask>
      {carta === "militares" && <Rosa cx={1120} cy={1010} r={96} />}
      <path className="tracejado" d={caminho[carta]} />
    </svg>
  );
}
