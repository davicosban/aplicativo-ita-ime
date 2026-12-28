"use client";
import { useId, useState } from "react";
import { conicas, limite, numero } from "@/data/conicas";
import { Conta } from "./Conta";

const u = 40, lado = limite * u, q = ([x, y]) => `${(x * u).toFixed(1)},${(-y * u).toFixed(1)}`;
const marcas = Array.from({ length: 2 * limite + 1 }, (_, i) => i - limite);
const linha = (pontos) => `M${pontos.map(q).join("L")}`;

export function Conica() {
  const id = useId();
  const [qual, setQual] = useState("elipse");
  const tipo = conicas.find((c) => c.id === qual);
  const [coef, setCoef] = useState(tipo.inicio);
  const [t, setT] = useState(15);
  const c = tipo.montar(coef), p = c.em(t / 100), dois = c.focos.length === 2;
  return (
    <div className="graf conica">
      <fieldset className="graf-tipos">
        <legend>Curva</legend>
        {conicas.map((k) => <label key={k.id}><input type="radio" name={`${id}-c`} value={k.id} checked={k.id === qual} onChange={() => { setQual(k.id); setCoef(k.inicio); setT(k.id === "elipse" ? 15 : 80); }} /><span>{k.nome}</span></label>)}
      </fieldset>
      <div className="graf-quadro">
        <svg viewBox={`${-lado} ${-lado} ${2 * lado} ${2 * lado}`} role="img" aria-label={`${tipo.nome} de equação ${c.lei}`}>
          <path className="graf-malha" d={marcas.map((m) => `M${m * u},${-lado}V${lado}M${-lado},${m * u}H${lado}`).join("")} />
          <path className="graf-eixos" d={`M${-lado},0H${lado}M0,${-lado}V${lado}`} />
          {c.retas.map((r, k) => <path key={k} className="graf-assintota" d={linha(r)} />)}
          {c.ramos.map((r, k) => <path key={k} className="graf-curva" d={linha(r)} />)}
          {c.focos.map((f, k) => <path key={k} className="conica-raio" d={linha([f, p])} />)}
          {c.diretriz !== undefined && <path className="conica-raio" d={linha([p, [c.diretriz, p[1]]])} />}
          {c.focos.map((f, k) => <g key={k}><circle className="sim-foco" cx={f[0] * u} cy={-f[1] * u} r="8" /><text className="conica-nome" x={f[0] * u + (f[0] === 0 ? 16 : 0)} y={-f[1] * u + (f[0] === 0 ? 8 : 34)} textAnchor={f[0] === 0 ? "start" : "middle"}>{coef.m && coef.m === coef.n ? "centro" : dois ? `F${k ? "₂" : "₁"}` : "F"}</text></g>)}
          <circle className="sim-bola" cx={p[0] * u} cy={-p[1] * u} r="11" />
        </svg>
        <p className="sim-nota">{tipo.definicao}{qual === "hiperbole" ? " As pontilhadas são as assíntotas." : qual === "parabola" ? " A pontilhada é a diretriz." : ""} De −10 a 10.</p>
      </div>
      <div className="graf-lado">
        <p className="graf-lei"><output>{c.lei}</output></p>
        <div className="graf-coefs">
          {tipo.coefs.map(([k, nome, de, ate]) => <label key={k}><span>{qual === "elipse" ? (k === "m" ? "em x" : "em y") : <i>{k}</i>} = {coef[k]}</span><input type="range" min={de} max={ate} step="1" value={coef[k]} aria-label={nome} onChange={(e) => setCoef({ ...coef, [k]: Number(e.target.value) })} /></label>)}
          <label><span>ponto P</span><input type="range" min="0" max="100" step="1" value={t} aria-label="Posição do ponto P na curva" aria-valuetext={`x ${numero(p[0])}, y ${numero(p[1])}`} onChange={(e) => setT(Number(e.target.value))} /></label>
        </div>
        <dl className="graf-ler sim-contas">{[...c.medir(p), ...c.contas].map(([nome, ...l]) => <div key={nome}><dt>{nome}</dt>{l.map((x) => <dd key={x}><Conta t={x} /></dd>)}</div>)}</dl>
      </div>
    </div>
  );
}
