"use client";
import { Fragment, useState } from "react";
import { crase, lugares, verbos } from "@/data/ensaiar";
import { Escolha } from "./pecas";

export function Crase() {
  const [v, setV] = useState("vou");
  const [l, setL] = useState("bahia");
  const verbo = verbos.find((x) => x.id === v), lugar = lugares.find((x) => x.id === l), r = crase(verbo, lugar);
  return (
    <div className="graf ens ens-texto">
      <Escolha legenda="Verbo" opcoes={verbos.map((x) => [x.id, x.texto])} valor={v} mudar={setV} />
      <Escolha legenda="Lugar" opcoes={lugares.map((x) => [x.id, x.nome])} valor={l} mudar={setL} />
      <div className="ens-palco">
        <output className="ens-frase">{r.frases.map((f, i) => <span key={f}>{i > 0 && <small>ou </small>}{f.split(/(\s(?:à|às|ao|aos|àquela|da|das|do|daquela|desta)(?=\s))/).map((t, k) => (k % 2 ? <Fragment key={k}> <mark>{t.trim()}</mark></Fragment> : t))}</span>)}</output>
        <p className="ens-soma"><span>{r.soma[0]}<small>preposição</small></span><b aria-hidden="true">+</b><span>{r.soma[1]}<small>{lugar.id === "aquela" ? "demonstrativo" : "artigo"}</small></span></p>
      </div>
      <div className="graf-lado">
        <p className="graf-lei"><output>{r.opcional ? "Crase opcional" : r.tem ? "Tem crase" : "Não tem crase"}</output></p>
        <p>{verbo.regra}</p>
        <p>{lugar.regra}</p>
        <p className="sim-regra">Teste para lugares: quem volta <strong>da</strong>, vai <strong>à</strong>; quem volta <strong>de</strong>, vai <strong>a</strong>. Troque o verbo para “Volto” e confira.</p>
      </div>
    </div>
  );
}
