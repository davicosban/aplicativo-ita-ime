"use client";
import { useEffect, useState } from "react";
import { provas, site } from "@/data/provas";
import { gravar, useGuardado } from "./guardado";

const anos = provas.filter((a) => a.provas.some((p) => p.horas));
const relogio = (s) => [s / 3600, (s % 3600) / 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, "0")).join(":");

export function Simulado() {
  // fim: horário em que acaba; resta: segundos guardados na pausa. O relógio sobrevive a recarregar a página.
  const atual = useGuardado("simulado", null);
  const [ano, setAno] = useState(anos[0].ano);
  const [id, setId] = useState("fase1");
  const [agora, setAgora] = useState(0);

  useEffect(() => {
    setAgora(Date.now());
    const t = setInterval(() => setAgora(Date.now()), 500);
    return () => clearInterval(t);
  }, []);

  const edicao = anos.find((a) => a.ano === (atual?.ano ?? ano));
  const prova = edicao.provas.find((p) => p.id === (atual?.id ?? id)) ?? edicao.provas[0];

  if (!atual)
    return (
      <form
        className="simulado"
        onSubmit={(e) => {
          e.preventDefault();
          gravar("simulado", { ano, id: prova.id, fim: Date.now() + prova.horas * 3600000 });
          setAgora(Date.now());
        }}
      >
        <label>
          Ano
          <select value={ano} onChange={(e) => setAno(Number(e.target.value))}>
            {anos.map((a) => <option key={a.ano}>{a.ano}</option>)}
          </select>
        </label>
        <label>
          Prova
          <select value={prova.id} onChange={(e) => setId(e.target.value)}>
            {edicao.provas.filter((p) => p.horas).map((p) => (
              <option key={p.id} value={p.id}>{p.nome}, {p.horas} h</option>
            ))}
          </select>
        </label>
        <button type="submit" className="botao">Começar</button>
      </form>
    );

  const pausado = atual.resta != null;
  const resta = atual.encerrado ? 0 : pausado ? atual.resta : Math.max(0, Math.ceil((atual.fim - (agora || atual.fim)) / 1000));
  const acabou = atual.encerrado || (!pausado && agora > 0 && resta === 0);

  return (
    <div className="simulado-ativo">
      <h2>ITA {edicao.ano}, {prova.nome}</h2>
      <p className="relogio" role="timer">{acabou ? "Encerrado" : relogio(resta)}</p>
      <p><a href={site + prova.arquivo} target="_blank" rel="noopener">Abrir a prova em PDF</a></p>
      {acabou && (
        <ul>
          {edicao.gabaritos.map((g) => (
            <li key={g.arquivo}><a href={site + g.arquivo} target="_blank" rel="noopener">{g.nome}</a></li>
          ))}
        </ul>
      )}
      <div className="acoes">
        {!acabou && (
          <>
            <button
              type="button"
              className="botao secundario"
              onClick={() => gravar("simulado", pausado
                ? { ano: atual.ano, id: atual.id, fim: Date.now() + atual.resta * 1000 }
                : { ano: atual.ano, id: atual.id, resta })}
            >
              {pausado ? "Continuar" : "Pausar"}
            </button>
            <button type="button" className="botao" onClick={() => gravar("simulado", { ...atual, encerrado: true })}>
              Encerrar e ver o gabarito
            </button>
          </>
        )}
        <button type="button" className="botao secundario" onClick={() => gravar("simulado", null)}>
          {acabou ? "Novo simulado" : "Desistir"}
        </button>
      </div>
    </div>
  );
}
