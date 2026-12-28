"use client";
import { createContext, use, useRef, useState } from "react";

const Ligado = createContext(false);

// Treino de memória: as fórmulas ficam cobertas e cada uma aparece no toque.
export function Treino({ children }) {
  const [vez, setVez] = useState(0); // 0: desligado; muda a cada recomeço, e as descobertas voltam a ficar cobertas
  return (
    <Ligado value={vez}>
      <div className="acoes treino">
        <button type="button" className="botao" aria-pressed={vez > 0} onClick={() => setVez(vez > 0 ? 0 : 1)}>{vez > 0 ? "Mostrar todas" : "Treinar de memória"}</button>
        {vez > 0 && <button type="button" className="botao secundario" onClick={() => setVez(vez + 1)}>Cobrir de novo</button>}
        <button type="button" className="botao secundario" onClick={() => print()}>Imprimir</button>
        <p role="status">{vez > 0 && "Tente lembrar a fórmula antes de tocar em Ver."}</p>
      </div>
      {children}
    </Ligado>
  );
}

export function Coberta({ nome, children }) {
  const vez = use(Ligado);
  const [vista, setVista] = useState(0);
  const formula = useRef(null);
  const coberta = vez > 0 && vista !== vez;
  return (
    <div className="coberta" data-coberta={coberta || undefined}>
      <div inert={coberta} ref={formula} tabIndex={-1}>{children}</div>
      {coberta && <button type="button" className="visto" aria-label={`Ver a fórmula: ${nome}`} onClick={() => {
        setVista(vez);
        requestAnimationFrame(() => formula.current?.focus({ preventScroll: true })); // o botão some: o foco fica na fórmula
      }}>Ver</button>}
    </div>
  );
}
