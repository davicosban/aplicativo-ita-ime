"use client";
import { useState } from "react";
import { converter, grandezas, lerNumero, mostrar } from "@/data/unidades";

const Numero = ({ x }) => {
  const { base, expoente } = mostrar(x);
  return <>{base}{expoente !== undefined && <> · 10<sup>{String(expoente).replace("-", "−")}</sup></>}</>;
};

export function Conversor() {
  const [g, setG] = useState(grandezas[5]);
  const [de, setDe] = useState(grandezas[5].de);
  const [para, setPara] = useState(grandezas[5].para);
  const [texto, setTexto] = useState("72");
  const escolher = (id) => {
    const nova = grandezas.find((x) => x.id === id);
    setG(nova); setDe(nova.de); setPara(nova.para);
  };
  const x = lerNumero(texto);
  const opcoes = g.unidades.map(([nome, s], i) => <option key={s} value={i}>{nome} ({s})</option>);
  return (
    <form className="conversor" onSubmit={(e) => e.preventDefault()}>
      <label>Grandeza
        <select value={g.id} onChange={(e) => escolher(e.target.value)}>{grandezas.map((x) => <option key={x.id} value={x.id}>{x.nome}</option>)}</select>
      </label>
      <label>Valor
        <input type="text" inputMode="text" autoComplete="off" maxLength={24} value={texto} onChange={(e) => setTexto(e.target.value)} aria-invalid={x === null && !!texto.trim()} aria-describedby="ajuda-do-valor" />
      </label>
      <label>De<select value={de} onChange={(e) => setDe(+e.target.value)}>{opcoes}</select></label>
      <button type="button" className="botao secundario" onClick={() => { setDe(para); setPara(de); }}>Inverter</button>
      <label>Para<select value={para} onChange={(e) => setPara(+e.target.value)}>{opcoes}</select></label>
      <output>
        {x === null ? (texto.trim() ? "Escreva só o número, como 2,5 ou 2,5e-3." : "Escreva um valor.") : <><span><Numero x={x} /> {g.unidades[de][1]} =</span> <strong><Numero x={converter(x, g.unidades[de], g.unidades[para])} /> {g.unidades[para][1]}</strong></>}
      </output>
      <p id="ajuda-do-valor">Potência de 10: escreva 3e8 para 3 · 10<sup>8</sup>.{g.obs && ` ${g.obs}`}</p>
    </form>
  );
}
