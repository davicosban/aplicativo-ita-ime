"use client";
import { useEffect, useRef } from "react";

// Lista de matérias sobre o mapa. No toque não existe hover: marca com data-dedo a matéria que está sob o dedo.
export function Materias({ className, children }) {
  const lista = useRef(null);
  useEffect(() => {
    let atual = null;
    const marcar = (link) => {
      if (link === atual) return;
      atual?.removeAttribute("data-dedo");
      link?.setAttribute("data-dedo", "");
      atual = link;
    };
    const seguir = (e) => {
      const { clientX, clientY } = e.touches[0];
      const link = document.elementFromPoint(clientX, clientY)?.closest("a");
      marcar(lista.current?.contains(link) ? link : null);
    };
    const soltar = () => marcar(null);
    const eventos = { touchstart: seguir, touchmove: seguir, touchend: soltar, touchcancel: soltar };
    for (const [nome, f] of Object.entries(eventos)) document.addEventListener(nome, f, { passive: true });
    return () => {
      for (const [nome, f] of Object.entries(eventos)) document.removeEventListener(nome, f);
    };
  }, []);
  return <ul ref={lista} className={className} aria-label="Aulas por matéria">{children}</ul>;
}
