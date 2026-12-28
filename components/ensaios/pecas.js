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
