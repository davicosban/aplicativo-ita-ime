"use client";
import { useState } from "react";
import { duasNotas } from "@/data/ensaiar";
import { competencias } from "@/data/redacao";
import { Resposta } from "./pecas";

export function DuasNotas() {
  const [a, setA] = useState([160, 160, 120, 160, 120]);
  const [b, setB] = useState([160, 120, 120, 120, 160]);
  const r = duasNotas(a, b);
  const motivo = [r.total && `as notas totais diferem ${Math.abs(r.A - r.B)} pontos, mais de 100`, r.longe.length > 0 && `há diferença de mais de 80 pontos em ${r.longe.map((i) => competencias[i].nome).join(" e em ")}`].filter(Boolean).join("; ");
  return (
    <div className="graf ens">
      <div className="ens-notas">
        {competencias.map((c, i) => (
          <fieldset key={c.nome} data-longe={r.longe.includes(i) || undefined}>
            <legend>{i + 1}. {c.nome}</legend>
            {[["1º corretor", a, setA, "a"], ["2º corretor", b, setB, "b"]].map(([nome, lista, mudar, cor]) => (
              <label key={nome}><span>{nome}</span><input type="range" className={`ens-regua-${cor}`} min="0" max="200" step="40" value={lista[i]} aria-label={`${c.nome}, ${nome}`} onChange={(e) => mudar(lista.map((x, k) => (k === i ? Number(e.target.value) : x)))} /><b>{lista[i]}</b></label>
            ))}
          </fieldset>
        ))}
      </div>
      <div className="graf-lado">
        <Resposta sobre={r.terceiro ? "Discrepância" : "Média dos dois corretores"}>{r.terceiro ? "Vai para o 3º corretor" : `Nota ${r.media}`}</Resposta>
        <dl className="graf-ler">
          <div><dt>1º corretor</dt><dd>{r.A}</dd></div><div><dt>2º corretor</dt><dd>{r.B}</dd></div><div><dt>Diferença</dt><dd>{Math.abs(r.A - r.B)}</dd></div>
        </dl>
        <p className="ens-motivo">{r.terceiro ? `Precisa de outra correção porque ${motivo}.` : "A diferença está dentro do limite: até 100 pontos no total e até 80 em cada competência."}</p>
        <p className="sim-regra">Cada competência vale de 0 a 200, de 40 em 40. Confira as regras na cartilha do participante do ano da sua prova.</p>
      </div>
    </div>
  );
}
