"use client";
import { useState } from "react";
import { fatos } from "@/data/tempo";
import { Regua } from "../Regua";
import { Resposta } from "./pecas";

const de = 1500, ate = 2000;
// [nome, começo, fim]; as datas são as dos marcos mais usados
const trilhas = [
  ["Brasil", "c", [["Colônia", 1500, 1822], ["Império", 1822, 1889], ["República", 1889, 2000]]],
  ["Governo", "a", [["Governo-Geral e vice-reis", 1549, 1808], ["D. João", 1808, 1821], ["D. Pedro I", 1822, 1831], ["Regência", 1831, 1840], ["D. Pedro II", 1840, 1889], ["República Velha", 1889, 1930], ["Era Vargas", 1930, 1945], ["República de 1946", 1946, 1964], ["Ditadura militar", 1964, 1985], ["Nova República", 1985, 2000]]],
  ["Trabalho", "b", [["Escravidão legal no Brasil", 1530, 1888]]],
  ["Mundo", "a", [["Idade Moderna", 1500, 1789], ["Idade Contemporânea", 1789, 2000]]],
  ["Conflitos", "b", [["Guerra dos Trinta Anos", 1618, 1648], ["Guerras Napoleônicas", 1803, 1815], ["Primeira Guerra Mundial", 1914, 1918], ["Segunda Guerra Mundial", 1939, 1945], ["Guerra Fria", 1947, 1991]]],
];
const romano = (n) => [["X", 10], ["IX", 9], ["V", 5], ["IV", 4], ["I", 1]].reduce(([s, r], [l, v]) => { while (r >= v) { s += l; r -= v; } return [s, r]; }, ["", n])[0];
const x = (ano) => ((ano - de) / (ate - de)) * 1000;

export function MesmoAno() {
  const [ano, setAno] = useState(1822);
  const agora = trilhas.map(([nome, cor, l]) => [nome, cor, l.filter(([, a, b]) => ano >= a && ano <= b).map((p) => p[0])]);
  const perto = ["b", "m"].map((onde) => {
    const l = fatos.filter((f) => f[1] === onde && f[0] >= de - 50);
    return [onde === "b" ? "Brasil" : "Mundo", l.filter((f) => f[0] <= ano).at(-1), l.find((f) => f[0] > ano)];
  });
  return (
    <div className="graf ens">
      <div className="graf-quadro">
        <svg viewBox="-10 -20 1020 610" role="img" aria-label={`Faixas de ${de} a ${ate}, com o ano ${ano} marcado`}>
          {[1500, 1600, 1700, 1800, 1900, 2000].map((a) => <g key={a}><path className="graf-malha" d={`M${x(a)},0V530`} /><text x={x(a)} y="570" textAnchor={a === de ? "start" : a === ate ? "end" : "middle"}>{a}</text></g>)}
          {trilhas.map(([nome, cor, l], i) => (
            <g key={nome} transform={`translate(0 ${i * 106})`}>
              <text x="0" y="28">{nome}</text>
              {l.map(([n, a, b]) => <rect key={n} className={`ens-trilha ens-${cor}`} data-viva={(ano >= a && ano <= b) || undefined} x={x(a) + 1.5} width={Math.max(5, x(b) - x(a) - 3)} y="42" height="44" />)}
            </g>
          ))}
          <path className="ens-agora" d={`M${x(ano)},34V530`} />
        </svg>
        <p className="sim-nota">Faixa cheia: o que está em curso no ano escolhido.</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre={`Século ${romano(Math.ceil(ano / 100))}`}>{ano}</Resposta>
        <div className="graf-coefs"><Regua rotulo={`ano ${ano}`} nome="Ano" texto={String(ano)} valor={ano} de={de} ate={ate} ima={1} mudar={(v) => setAno(Math.round(v))} /></div>
        <dl className="graf-ler ens-agora-lista">{agora.map(([nome, , l]) => <div key={nome}><dt>{nome}</dt><dd>{l.join(" e ") || "—"}</dd></div>)}</dl>
        {perto.map(([nome, antes, depois]) => (
          <div key={nome} className="ens-fatos">
            <h3>{nome}</h3>
            {antes && <p><b>{antes[0]}{antes[0] === ano ? ", neste ano" : ""}</b> {antes[3]}. {antes[4]}</p>}
            {depois && <p className="sim-regra">Depois, em {depois[0]}: {depois[3]}.</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
