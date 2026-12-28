"use client";
import { useState } from "react";
import { nomes } from "@/data/nomes";
import { gravar } from "./guardado";

export function ApagarDados() {
  const [feito, setFeito] = useState(false);
  const apagar = () => {
    if (!confirm("Apagar as aulas marcadas, o último tópico aberto, os planos de estudos, os resultados de simulado, o caderno de erros, o tempo de estudo, as anotações, as redações, as marcas dos treinos, as respostas das provas resolvidas, os desafios do dia, o diagnóstico, os flashcards, as equações balanceadas, o simulado e a prova em andamento, a lista de questões, a escolha de cor e as páginas guardadas para abrir sem internet?")) return;
    for (const chave of ["vistos", "recente", "resultados", "erros", "estudo", "estudo-agora", "notas", "redacoes", "contas", "provas", "fazendo", "lista", "desafio", "diagnostico", "fichas", "balanceadas", "tema", "simulado", ...nomes.flatMap((c) => [`simulado-${c.id}`, `plano-${c.id}`])]) {
      gravar(chave, null);
      try {
        localStorage.removeItem(chave);
      } catch {}
    }
    // as páginas guardadas para abrir sem internet
    if ("caches" in window) caches.keys().then((l) => Promise.all(l.filter((n) => /^(paginas|arquivos)-/.test(n)).map((n) => caches.delete(n)))).catch(() => {});
    setFeito(true);
  };
  return (
    <p>
      <button type="button" className="botao secundario" onClick={apagar}>Apagar meus dados deste aparelho</button>{" "}
      <span role="status">{feito && "Pronto, tudo foi apagado."}</span>
    </p>
  );
}
