"use client";
import { usePathname } from "next/navigation";
import { contato, site } from "@/data/endereco";

// Abre um aviso já preenchido na página de contato (GitHub). Quem escreve lê tudo antes de publicar.
export function AcheiErro({ sobre, linhas = [], className }) {
  const pagina = site + usePathname();
  const texto = [`Página: ${pagina}`, ...linhas, "", "O que está errado:", ""].join("\n");
  const href = `${contato}/new?${new URLSearchParams({ title: `Erro em ${sobre}`.slice(0, 120), body: texto.slice(0, 1800) })}`;
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" title="Abre um aviso no GitHub, que pede uma conta gratuita">Achei um erro<span className="oculto">, abre o GitHub em outra aba</span></a>;
}
