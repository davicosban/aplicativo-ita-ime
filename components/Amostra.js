"use client";
import { useEffect, useRef, useState } from "react";
import { acertou, lerResposta, resposta } from "@/data/contas";
import { Como, Conta } from "./Conta";

// o primeiro problema vem na página; os outros só são carregados quando a pessoa pede
const primeiro = { p: "Uma pedra é solta de 80 m de altura. Com que velocidade ela chega ao chão, sem resistência do ar? Use g = 10 m/s^{2}.", r: [40, 1], u: "m/s", como: "v^{2} = 2 · g · h; v = √(2 · g · h) = √(2 · 10 · 80)" };

export function Amostra() {
  const [q, setQ] = useState(primeiro);
  const [texto, setTexto] = useState("");
  const [dada, setDada] = useState(null);
  const [aviso, setAviso] = useState("");
  const campo = useRef(null);
  const seguinte = useRef(null);

  const passou = useRef(false);
  useEffect(() => { if (passou.current) (seguinte.current ?? campo.current)?.focus({ preventScroll: true }); }, [q, dada]);

  const responder = (e) => {
    e.preventDefault();
    if (lerResposta(texto) === null) {
      setAviso("Escreva um número, como 12 ou 0,75.");
      return campo.current.focus();
    }
    setAviso("");
    passou.current = true;
    setDada(texto);
  };
  const outro = async () => {
    const { areas: todas, daCarta } = await import("@/data/problemas");
    const areas = daCarta(todas, "enem"); // só o que todas as provas cobram
    let nova;
    do nova = areas[Math.floor(Math.random() * areas.length)].gera(Math.random); while (nova.p === q.p);
    setQ({ ...nova, p: /(· |\()g\b/.test(nova.como) ? `${nova.p} Use g = 10 m/s^{2}.` : nova.p });
    setTexto("");
    setDada(null);
  };
  const certa = dada !== null && acertou(q, dada);

  return (
    <div className="amostra">
      <p className="amostra-enunciado" id="amostra-enunciado"><Conta t={q.p} /></p>
      {dada === null ? (
        <form className="conta-resposta" onSubmit={responder}>
          <label htmlFor="amostra-resposta">Resposta{q.u && <>, em <Conta t={q.u} /></>}</label>
          <input id="amostra-resposta" ref={campo} value={texto} onChange={(e) => setTexto(e.target.value)} aria-describedby="amostra-enunciado" autoComplete="off" maxLength={20} enterKeyHint="go" inputMode="decimal" />
          <button type="submit" className="botao">Responder</button>
        </form>
      ) : (
        <>
          <p role="status"><strong>{certa ? "Certa." : <>O certo é <Conta t={resposta(q)} />{q.u && <> <Conta t={q.u} /></>}.</>}</strong></p>
          <Como q={q} />
          <button type="button" className="botao" ref={seguinte} onClick={outro}>Outro problema</button>
        </>
      )}
      <p className="conta-aviso" role="status">{aviso}</p>
    </div>
  );
}
