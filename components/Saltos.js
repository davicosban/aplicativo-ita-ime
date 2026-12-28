"use client";
import { useEffect, useRef, useState } from "react";

// Matérias dos aulões: acompanham a rolagem e marcam em qual a pessoa está.
export function Saltos({ itens }) {
  const [atual, setAtual] = useState(null);
  const lista = useRef(null);

  useEffect(() => {
    let quadro = 0;
    const ver = () => {
      quadro = 0;
      // com filtro ligado, uma matéria sem aula some da página
      const secoes = itens.map((m) => document.getElementById(m.slug)).filter(Boolean);
      const linha = innerHeight * 0.35;
      const fim = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      setAtual((fim ? secoes : secoes.filter((s) => s.getBoundingClientRect().top <= linha)).at(-1)?.id ?? null);
    };
    const pedir = () => { quadro ||= requestAnimationFrame(ver); };
    ver();
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(quadro);
      removeEventListener("scroll", pedir);
      removeEventListener("resize", pedir);
    };
  }, [itens]);

  // na faixa do celular, a matéria atual fica à vista; só a faixa rola, nunca a página
  useEffect(() => {
    const ul = lista.current;
    const a = ul.querySelector("[aria-current]");
    if (a) ul.scrollLeft += a.getBoundingClientRect().left - ul.getBoundingClientRect().left - (ul.clientWidth - a.offsetWidth) / 2;
  }, [atual]);

  return (
    <nav className="saltos" aria-label="Matérias">
      <ul className="niveis" ref={lista}>
        {itens.map((m) => <li key={m.slug}><a href={`#${m.slug}`} aria-current={atual === m.slug ? "true" : undefined}>{m.nome}</a></li>)}
      </ul>
    </nav>
  );
}
