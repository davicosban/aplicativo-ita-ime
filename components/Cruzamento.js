"use client";
import { useId, useState } from "react";
import { cruzamentos, cruzar, escrever } from "@/data/cruzar";
import { Conta } from "./Conta";

const porcento = (x) => `${(x * 100).toLocaleString("pt-BR", { maximumFractionDigits: 2 })}%`;

export function Cruzamento() {
  const id = useId();
  const [qual, setQual] = useState("um");
  const [pais, setPais] = useState([1, 1]);
  const [marcado, setMarcado] = useState(null);
  const tipo = cruzamentos.find((c) => c.id === qual), r = cruzar(tipo, tipo.mae[pais[0]], tipo.pai[pais[1]]);
  const vale = r.fenotipos.some((f) => f.nome === marcado) ? marcado : null;
  return (
    <div className="cruz">
      <fieldset className="graf-tipos">
        <legend>Herança</legend>
        {cruzamentos.map((c) => <label key={c.id}><input type="radio" name={`${id}-h`} value={c.id} checked={c.id === qual} onChange={() => { setQual(c.id); setPais(c.inicio); setMarcado(null); }} /><span>{c.nome}</span></label>)}
      </fieldset>
      <p><Conta t={tipo.dica} /></p>
      {[["Mãe", tipo.mae], ["Pai", tipo.pai]].map(([nome, opcoes], n) => (
        <fieldset className="graf-tipos cruz-pais" key={nome}>
          <legend>{nome}</legend>
          {opcoes.map((g, k) => <label key={escrever(g)}><input type="radio" name={`${id}-${n}`} value={k} checked={pais[n] === k} onChange={() => setPais(n ? [pais[0], k] : [k, pais[1]])} /><span><Conta t={escrever(g)} /></span></label>)}
        </fieldset>
      ))}
      <div className="cruz-resultado">
        <table className="cruz-quadro">
          <caption>Gametas da mãe nas linhas, do pai nas colunas</caption>
          <thead><tr><td />{r.pais.map((g) => <th key={g} scope="col"><Conta t={g} /></th>)}</tr></thead>
          <tbody>{r.quadro.map((linha, k) => <tr key={r.maes[k]}><th scope="row"><Conta t={r.maes[k]} /></th>{linha.map((c, j) => <td key={r.pais[j]} data-marcado={c.fenotipo === vale || undefined}><Conta t={c.genotipo} /></td>)}</tr>)}</tbody>
        </table>
        <div>
          <h2>Filhos possíveis</h2>
          <ul className="cruz-fenotipos">
            {r.fenotipos.map((f) => <li key={f.nome}><button type="button" aria-pressed={f.nome === vale} onClick={() => setMarcado(f.nome === vale ? null : f.nome)}><span>{f.nome}</span><strong>{f.fracao}{f.parte < 1 && ` (${porcento(f.parte)})`}</strong></button></li>)}
          </ul>
          <p className="sim-nota">Toque em um para ver onde ele aparece no quadro.</p>
          <h3>Genótipos</h3>
          <p className="cruz-genotipos">{r.genotipos.map((g) => <span key={g.nome}><Conta t={g.nome} /> {g.fracao}</span>)}</p>
        </div>
      </div>
    </div>
  );
}
