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
  // guarda o ponto clicado: é nele que o mapa se aproxima ao abrir a página da matéria
  const mirar = (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    const alvo = (link.querySelector("svg") ?? link).getBoundingClientRect();
    const folha = document.getElementById("conteudo").getBoundingClientRect();
    const raiz = document.documentElement.style;
    document.documentElement.dataset.mira = link.pathname.replace(/\/$/, "");
    raiz.setProperty("--mira-x", `${alvo.x + alvo.width / 2 - folha.x}px`);
    raiz.setProperty("--mira-y", `${alvo.y + alvo.height / 2 - folha.y}px`);
    // mergulho da Fuvest: o símbolo tocado vai para o meio da tela e fica grande
    const grande = Math.min(innerWidth, innerHeight) * 0.6;
    const meio = [innerWidth / 2, innerHeight * 0.5];
    const medidas = {
      "--de-x": alvo.x, "--de-y": alvo.y, "--de-l": alvo.width,
      "--meio-x": meio[0] - grande / 2, "--meio-y": meio[1] - grande / 2, "--meio-l": grande,
      "--vai-x": meio[0] - alvo.x - alvo.width / 2, "--vai-y": meio[1] - alvo.y - alvo.height / 2,
    };
    for (const [nome, v] of Object.entries(medidas)) raiz.setProperty(nome, `${v}px`);
    raiz.setProperty("--zoom", grande / alvo.width);
  };
  return <ul ref={lista} onClick={mirar} className={className} aria-label="Aulas por matéria">{children}</ul>;
}
