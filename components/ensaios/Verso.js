"use client";
import { Fragment, useState } from "react";
import { escandir, metros, versos } from "@/data/ensaiar";

export function Verso() {
  const [i, setI] = useState(2);
  const [juntas, setJuntas] = useState([]);
  const verso = versos[i], r = escandir(verso, juntas), certo = r.total === verso.metro;
  // posições das sílabas de cada palavra, para a linha nunca quebrar no meio de uma
  const palavras = r.silabas.reduce((l, s, k) => { (k === 0 || r.silabas[k - 1].fim ? l[l.push([]) - 1] : l.at(-1)).push(k); return l; }, []);
  return (
    <div className="graf ens ens-texto">
      <label className="tit-indicador ens-escolher">Verso<select value={i} onChange={(e) => { setI(Number(e.target.value)); setJuntas([]); }}>{versos.map((v, k) => <option key={k} value={k}>{v.palavras.join(" ").replaceAll("-", "").replace("Vaise", "Vai-se")}</option>)}</select></label>
      <div className="ens-palco">
        <p className="ens-verso">
          {palavras.map((p) => <span key={p[0]} className="ens-palavra">{p.map((k) => { const s = r.silabas[k]; return (
            <Fragment key={k}>
              <span className="ens-silaba" data-tonica={k === verso.tonica || undefined} data-fora={k > verso.tonica || undefined}><small>{k > verso.tonica ? "–" : s.n}</small><span>{s.texto}</span></span>
              {r.encontros.includes(k)
                ? <button type="button" className="ens-junta" aria-pressed={r.feitas.includes(k)} aria-label={`Juntar ${s.texto} e ${r.silabas[k + 1].texto}`} onClick={() => setJuntas(juntas.includes(k) ? juntas.filter((x) => x !== k) : [...juntas, k])}>{r.feitas.includes(k) ? "‿" : "+"}</button>
                : s.fim && <span className="ens-espaco" aria-hidden="true" />}
            </Fragment>
          ); })}</span>)}
        </p>
        <p className="sim-nota">{verso.obra}</p>
      </div>
      <div className="graf-lado">
        <p className="graf-lei"><small>{certo ? `É o metro do poema: ${metros[verso.metro]}` : "Toque no + entre duas vogais para juntar as sílabas"}</small><output>{r.total} sílabas poéticas</output></p>
        <dl className="graf-ler sim-contas">
          <div><dt>Onde parar de contar</dt><dd>Na última sílaba tônica: “{r.silabas[verso.tonica].texto}”</dd></div>
          <div><dt>Encontros de vogais entre palavras</dt><dd>{r.encontros.length ? `${r.encontros.length}: ${r.encontros.map((k) => `${r.silabas[k].texto} + ${r.silabas[k + 1].texto}`).join(", ")}` : "Nenhum: aqui basta contar"}</dd></div>
          <div><dt>Nomes dos metros</dt><dd>5: redondilha menor. 7: redondilha maior. 10: decassílabo. 12: alexandrino.</dd></div>
        </dl>
        <p className="sim-regra">Na leitura, a vogal que termina uma palavra costuma se juntar à que começa a seguinte. Quem decide é o ritmo do poema.</p>
      </div>
    </div>
  );
}
