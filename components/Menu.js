"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const itens = [["/aulas", "Aulas"], ["/provas", "Provas"], ["/simulado", "Simulado"], ["/resolucoes", "Resoluções"]];

export function Menu() {
  const aqui = usePathname();
  return (
    <nav aria-label="Principal">
      {itens.map(([href, nome]) => (
        <Link key={href} href={href} aria-current={aqui.startsWith(href) ? (aqui.replace(/\/$/, "") === href ? "page" : "true") : undefined}>{nome}</Link>
      ))}
    </nav>
  );
}
