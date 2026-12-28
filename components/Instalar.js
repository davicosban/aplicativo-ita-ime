"use client";
import { useEffect, useRef, useState } from "react";

// O Chrome avisa quando dá para instalar; nos outros, o caminho é pelo menu do navegador.
let convite = null;
if (typeof window !== "undefined") addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  convite = e;
});

export function Instalar() {
  const [aberto, setAberto] = useState(false);
  const janela = useRef(null);
  useEffect(() => { if (aberto) janela.current?.showModal(); }, [aberto]);

  return (
    <div className="instalar">
      <button type="button" onClick={async () => {
        if (!convite) return setAberto(true);
        const c = convite;
        convite = null; // cada convite só pode ser usado uma vez
        await c.prompt();
      }}>Instalar no celular</button>
      {aberto && (
        <dialog ref={janela} aria-labelledby="t-instalar" onClose={() => setAberto(false)} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
          <div>
            <h2 id="t-instalar">Instalar no celular</h2>
            <p>O site ganha um ícone na tela inicial e abre sem a barra do navegador. É grátis e não passa por loja de aplicativos. As páginas que você já abriu, como flashcards, treinos e fórmulas, funcionam sem internet. Os vídeos precisam dela.</p>
            <dl>
              <dt>iPhone e iPad</dt>
              <dd>Toque em Compartilhar e depois em “Adicionar à Tela de Início”.</dd>
              <dt>Android</dt>
              <dd>Abra o menu do navegador (os três pontos) e toque em “Instalar app” ou “Adicionar à tela inicial”.</dd>
            </dl>
            <button type="button" className="botao" onClick={() => janela.current.close()}>Entendi</button>
          </div>
        </dialog>
      )}
    </div>
  );
}
