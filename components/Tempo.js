"use client";
import Link from "next/link";
import { useState } from "react";

const escrito = (ano) => (ano < 0 ? `${-ano} a.C.` : String(ano));
const lados = [["", "Tudo"], ["m", "Mundo"], ["b", "Brasil"]];

export function Tempo({ base, partes }) {
  const [lado, setLado] = useState("");
  const [vez, setVez] = useState(0); // 0: datas à vista; muda a cada recomeço
  const [vistas, setVistas] = useState(new Set());
  const treinar = (n) => { setVez(n); setVistas(new Set()); };
  const visiveis = partes
    .map((p) => ({ ...p, anos: p.anos.map((a) => ({ ...a, itens: a.itens.filter((f) => !lado || f.onde === lado) })).filter((a) => a.itens.length) }))
    .filter((p) => p.anos.length);

  return (
    <>
      <div className="estudo">
        <fieldset>
          <legend>Mostrar</legend>
          {lados.map(([id, nome]) => <label key={id}><input type="radio" name="lado" checked={lado === id} onChange={() => setLado(id)} /><span>{nome}</span></label>)}
        </fieldset>
        <button type="button" className="botao" aria-pressed={vez > 0} onClick={() => treinar(vez ? 0 : 1)}>{vez ? "Mostrar as datas" : "Treinar as datas"}</button>
        {vez > 0 && <button type="button" className="botao secundario" onClick={() => treinar(vez + 1)}>Cobrir de novo</button>}
      </div>
      <p role="status" className="aviso">{vez > 0 && "Diga o ano antes de tocar em “Ver”."}</p>

      {visiveis.map((p) => (
        <section key={p.titulo} className="parte">
          <h2>{p.titulo}</h2>
          <p>{p.resumo}</p>
          <ol className="tempo" data-lado={lado || undefined}>
            {p.anos.map(({ ano, itens }) => {
              const coberta = vez > 0 && !vistas.has(ano);
              return (
                <li key={ano}>
                  <div className="ano">
                    {coberta
                      ? <button type="button" aria-label={`Ver o ano: ${itens.map((f) => f.titulo).join(" e ")}`} onClick={() => setVistas((v) => new Set(v).add(ano))}>Ver</button>
                      : <strong>{escrito(ano)}</strong>}
                  </div>
                  {itens.map((f) => (
                    <div key={f.titulo} className="fato" data-onde={f.onde}>
                      <h3>{f.titulo}<span className="onde"> {f.onde === "b" ? "Brasil" : "Mundo"}</span></h3>
                      <p>{f.nota}</p>
                      {f.topico && <Link href={`${base}/aulas/historia/${f.topico.slug}`} aria-label={`Aulas de ${f.topico.titulo}, sobre ${f.titulo}`}>{f.topico.titulo}</Link>}
                    </div>
                  ))}
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </>
  );
}
