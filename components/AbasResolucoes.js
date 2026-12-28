import Link from "next/link";

const abas = [["/resolucoes/ita-2027", "Resolução ITA 2027"], ["/resolucoes/ita-2026", "ITA 2026"], ["/resolucoes/ita-2025", "ITA 2025"], ["/resolucoes/ita-2024", "ITA 2024"], ["/resolucoes/ime-2025-2026", "IME 2026"], ["/resolucoes/ime-2024-2025", "IME 2025"], ["/resolucoes/por-assunto", "Por assunto"], ["/resolucoes", "Outras"]];
export const AbasResolucoes = ({ aqui }) => (
  <nav className="abas-resolucoes" aria-label="Resoluções">
    {abas.map(([href, nome]) => <Link key={href} href={href} aria-current={href === aqui ? "page" : undefined}>{nome}</Link>)}
  </nav>
);
