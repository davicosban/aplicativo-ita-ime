import Link from "next/link";
import { provasResolvidas } from "@/data/provasresolvidas";

// as provas saem da lista, por vestibular; do IME, conta o segundo ano (2025-2026 é o de 2026)
const vestibulares = ["ITA", "IME"].map((nome) => ({ nome, provas: provasResolvidas.filter((p) => p.vest === nome).map((p) => ({ href: `/resolucoes/${p.id}`, ano: String(p.ano).slice(-4) })) }));
const outras = [["/resolucoes/por-assunto", "Por assunto"], ["/resolucoes/lista", "Montar lista"], ["/resolucoes/erradas", "Que errei"], ["/resolucoes", "Todas"]];

export const AbasResolucoes = ({ aqui }) => {
  const Aba = ({ href, children }) => <li><Link href={href} aria-current={href === aqui ? "page" : undefined}>{children}</Link></li>;
  return (
    <nav className="abas-resolucoes" aria-label="Resoluções">
      {vestibulares.map(({ nome, provas }) => (
        <div key={nome}>
          <span aria-hidden="true">Resolução {nome}</span>
          <ul aria-label={`Resolução ${nome}`}>{provas.map((p) => <Aba key={p.href} href={p.href}><span className="oculto">Resolução {nome} </span>{p.ano}</Aba>)}</ul>
        </div>
      ))}
      <ul aria-label="Mais resoluções">{outras.map(([href, nome]) => <Aba key={href} href={href}>{nome}</Aba>)}</ul>
    </nav>
  );
};
