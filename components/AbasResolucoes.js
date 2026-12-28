import Link from "next/link";

const abas = [["/resolucoes/ita-2027", "Resolução ITA 2027"], ["/resolucoes", "Outras questões"]];
export const AbasResolucoes = ({ aqui }) => (
  <nav className="abas-resolucoes" aria-label="Resoluções">
    {abas.map(([href, nome]) => <Link key={href} href={href} aria-current={href === aqui ? "page" : undefined}>{nome}</Link>)}
  </nav>
);
