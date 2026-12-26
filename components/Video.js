"use client";
import { useState } from "react";

// Só a capa carrega com a página; o player oficial entra no clique. Sem JavaScript, o link abre no YouTube.
// Sem autoplay de propósito: o YouTube só conta a visualização quando a pessoa aperta o play do próprio player.
export function Video({ id, lista, capa, titulo }) {
  const [aberto, setAberto] = useState(false);
  const cod = encodeURIComponent(id);

  if (aberto)
    return (
      <iframe
        ref={(quadro) => {
          quadro?.focus();
          quadro?.scrollIntoView({ block: "nearest" });
        }}
        src={`https://www.youtube-nocookie.com/embed/${lista ? `videoseries?list=${cod}` : cod}`}
        title={titulo}
        referrerPolicy="strict-origin-when-cross-origin"
        allow="encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );

  return (
    <a
      className="capa"
      href={`https://www.youtube.com/${lista ? "playlist?list=" : "watch?v="}${cod}`}
      aria-label={`${lista ? "Abrir a playlist" : "Assistir"}: ${titulo}`}
      onClick={(e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        setAberto(true);
      }}
    >
      {capa && <img src={`https://i.ytimg.com/vi/${capa}/hqdefault.jpg`} alt="" width="480" height="360" loading="lazy" referrerPolicy="no-referrer" />}
      <span className="tocar">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5Z" /></svg>
      </span>
      {lista && <span className="selo">Playlist</span>}
    </a>
  );
}
