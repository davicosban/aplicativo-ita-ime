"use client";
import { useId } from "react";
import { Conta } from "../Conta";

// escolha entre poucas opções: [[id, nome], ...]
export function Escolha({ legenda, opcoes, valor, mudar }) {
  const nome = useId();
  return (
    <fieldset className="graf-tipos">
      <legend>{legenda}</legend>
      {opcoes.map(([id, texto]) => <label key={id}><input type="radio" name={nome} value={id} checked={id === valor} onChange={() => mudar(id)} /><span>{texto}</span></label>)}
    </fieldset>
  );
}

export const Contas = ({ linhas }) => <dl className="graf-ler sim-contas">{linhas.map(([nome, ...l]) => <div key={nome}><dt>{nome}</dt>{l.map((t) => <dd key={t}><Conta t={t} /></dd>)}</div>)}</dl>;

export const Resposta = ({ sobre, children }) => <p className="graf-lei"><small>{sobre}</small><output>{children}</output></p>;

export const f1 = (x) => x.toFixed(1);

// seta de (x, y) com deslocamento (dx, dy): corpo em traço e ponta cheia
export function Vetor({ x, y, dx, dy, cor }) {
  const t = Math.hypot(dx, dy);
  if (t < 4) return null;
  const c = Math.min(26, t * 0.6), ux = dx / t, uy = dy / t, X = x + dx, Y = y + dy;
  return (
    <g className={`ens-forca ${cor}`}>
      <path d={`M${f1(x)},${f1(y)}L${f1(X - ux * c * 0.8)},${f1(Y - uy * c * 0.8)}`} />
      <path className="opt-ponta" d={`M${f1(X)},${f1(Y)}L${f1(X - ux * c - uy * c * 0.6)},${f1(Y - uy * c + ux * c * 0.6)}L${f1(X - ux * c + uy * c * 0.6)},${f1(Y - uy * c - ux * c * 0.6)}Z`} />
    </g>
  );
}

// nomes perto dos pontos, sem um cobrir o outro nem sair da caixa: pontos [x, y, texto, classe, direção preferida em graus]
export function Nomes({ pontos, caixa: [x0, y0, x1, y1], longe = 36 }) {
  const postos = [];
  for (const [x, y, texto, cor, pref = 0] of pontos) {
    const lx = texto.length * 13 + 6, ly = 22; // metade da largura e da altura, no tamanho do celular
    let melhor;
    for (const d of [longe, longe * 1.6, longe * 2.3]) for (const g of [0, 40, -40, 80, -80, 125, -125, 180]) {
      const a = ((pref + g) * Math.PI) / 180, cx = x + Math.cos(a) * (d + lx - 14), cy = y - Math.sin(a) * d;
      const bate = (px, py, m) => Math.max(0, lx + m - Math.abs(cx - px)) * Math.max(0, ly + m - Math.abs(cy - py));
      const fora = Math.max(0, x0 + lx - cx, cx + lx - x1, y0 + ly - cy, cy + ly - y1);
      const custo = fora * 1e4 + postos.reduce((s, p) => s + Math.max(0, lx + p.lx - Math.abs(cx - p.cx)) * Math.max(0, 2 * ly - Math.abs(cy - p.cy)) * 100, 0) + pontos.reduce((s, p) => s + bate(p[0], p[1], 4), 0) + Math.abs(g) * 0.1 + d * 0.2;
      if (!melhor || custo < melhor.custo) melhor = { cx, cy, lx, custo, texto, cor };
    }
    postos.push(melhor);
  }
  return postos.map((p, i) => <text key={i} className={p.cor} x={f1(p.cx)} y={f1(p.cy)} textAnchor="middle" dominantBaseline="central">{p.texto}</text>);
}
