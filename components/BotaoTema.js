"use client";
import { useEffect } from "react";

const sistema = "(prefers-color-scheme: dark)";
const aplicar = (tema) => (document.documentElement.dataset.tema = tema);
const salvo = () => {
  try {
    return localStorage.getItem("tema");
  } catch {
    return null;
  }
};

export function BotaoTema() {
  // sem escolha salva, acompanha o aparelho
  useEffect(() => {
    const m = matchMedia(sistema);
    const seguir = () => salvo() || aplicar(m.matches ? "escuro" : "claro");
    seguir();
    m.addEventListener("change", seguir);
    return () => m.removeEventListener("change", seguir);
  }, []);

  const trocar = (e) => {
    const raiz = document.documentElement;
    const tema = raiz.dataset.tema === "escuro" ? "claro" : "escuro";
    // o tema novo se abre em círculo a partir do botão
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const { x, y, width, height } = e.currentTarget.getBoundingClientRect();
      raiz.style.setProperty("--luz-x", `${x + width / 2}px`);
      raiz.style.setProperty("--luz-y", `${y + height / 2}px`);
      raiz.dataset.rumo = "tema";
      const t = document.startViewTransition(() => aplicar(tema));
      t.ready.catch(() => {}); // aba escondida: troca sem animação
      t.finished.finally(() => raiz.dataset.rumo === "tema" && delete raiz.dataset.rumo);
    } else aplicar(tema);
    try {
      localStorage.setItem("tema", tema);
    } catch {}
  };

  return (
    <button type="button" className="icone tema" onClick={trocar} aria-label="Alternar modo escuro" title="Alternar modo escuro">
      <svg className="lua" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
      </svg>
      <svg className="sol" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
