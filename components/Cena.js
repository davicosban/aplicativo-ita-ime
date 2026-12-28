import { Troca } from "./Troca";

// Abertura das páginas que não são de achar aula. O mapa fica para as aulas; aqui cada ferramenta aparece como o objeto que ela é.
const raios = (n, de, ate) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return `M${(Math.sin(a) * de).toFixed(1)},${(-Math.cos(a) * de).toFixed(1)}L${(Math.sin(a) * ate).toFixed(1)},${(-Math.cos(a) * ate).toFixed(1)}`; }).join("");

// a fatia mostra quanto a prova ocupa de um relógio de 12 horas
function Relogio({ horas }) {
  const a = ((horas ?? 4) / 12) * 2 * Math.PI, x = Math.sin(a) * 100, y = -Math.cos(a) * 100;
  return (
    <svg viewBox="-128 -128 256 256">
      {horas && <path className="relogio-fatia" d={`M0,0V-100A100,100 0 ${horas > 6 ? 1 : 0} 1 ${x.toFixed(1)},${y.toFixed(1)}Z`} />}
      <path className="relogio-traco" d={raios(60, 114, 120)} />
      <path className="relogio-hora" d={raios(12, 104, 120)} />
      <path className="relogio-ponteiro" d={`M0,0V-100M0,0L${(x * .7).toFixed(1)},${(y * .7).toFixed(1)}`} />
      <circle r="7" />
    </svg>
  );
}

const curvas = {
  graficos: "M30,20Q300,760 570,20",
  titulacao: "M0,340C180,330 280,330 300,200S400,60 600,50",
  onda: "M0,200C50,40 100,40 150,200S250,360 300,200S400,40 450,200S550,360 600,200",
  volta: "M300,30A170,170 0 1 1 299,30M300,200L420,80V200H300",
  elipse: "M40,200A260,150 0 1 1 560,200A260,150 0 1 1 40,200M88,200L400,62L512,200",
};

const desenhos = {
  quadro: ({ destaque }) => <span className="cena-conta" style={{ "--n": Math.max(4, String(destaque).length) }}>{destaque}</span>,
  horas: ({ destaque }) => <span>{destaque}</span>,
  passos: ({ destaque }) => destaque.map((p, i) => <span key={i}>{p}</span>),
  papel: ({ destaque }) => <span className="cena-formula">{destaque}</span>,
  fichas: ({ destaque }) => destaque.map((t) => <span key={t} className="cena-ficha">{t}</span>),
  relogio: ({ destaque }) => <Relogio horas={destaque} />,
  anos: ({ destaque }) => destaque.map((a) => <span key={a}>{a}</span>),
  agenda: () => Array.from({ length: 35 }, (_, i) => <i key={i} data-dia={i === 34 ? "prova" : i % 7 === 6 ? undefined : i < 33 ? "aula" : undefined} />),
  subida: () => <svg viewBox="0 0 600 360" preserveAspectRatio="none">{[70, 120, 150, 215, 260, 330].map((h, i) => <rect key={h} x={i * 100 + 4} y={360 - h} width="92" height={h} />)}</svg>,
  caderno: ({ destaque }) => destaque.map(([texto, certo]) => <span key={texto}><s>{texto}</s> <b>{certo}</b></span>),
  tempo: ({ destaque }) => destaque.map((a) => <span key={a}>{a}</span>),
  elementos: ({ destaque }) => destaque.map(([n, s]) => <span key={s}><small>{n}</small>{s}</span>),
  curva: ({ destaque }) => <svg viewBox="-20 -20 640 440"><path d={curvas[destaque]} /></svg>,
};

export function Cena({ tipo, destaque, titulo, nomeTitulo, volta, children }) {
  const Desenho = desenhos[tipo];
  return (
    <header className="cena" data-cena={tipo}>
      <div className="cena-texto">
        {volta}
        <Troca nome={nomeTitulo} tipo="titulo"><h1>{titulo}</h1></Troca>
        {children}
      </div>
      {Desenho && <div className="cena-desenho" aria-hidden="true"><Desenho destaque={destaque} /></div>}
    </header>
  );
}
