"use client";
import { useState } from "react";
import { nomes } from "@/data/nomes";
import { gravar } from "./guardado";

export function ApagarDados() {
  const [feito, setFeito] = useState(false);
  const apagar = () => {
    if (!confirm("Apagar as aulas marcadas, o último tópico aberto, os planos de estudos, os resultados de simulado, o caderno de erros, o tempo de estudo, as anotações, as redações, as marcas do treino de contas, as fichas de memória, as equações balanceadas, o simulado em andamento e a escolha de cor deste aparelho?")) return;
    for (const chave of ["vistos", "recente", "resultados", "erros", "estudo", "estudo-agora", "notas", "redacoes", "contas", "fichas", "balanceadas", "tema", "simulado", ...nomes.flatMap((c) => [`simulado-${c.id}`, `plano-${c.id}`])]) {
      gravar(chave, null);
      try {
        localStorage.removeItem(chave);
      } catch {}
    }
    setFeito(true);
  };
  return (
    <p>
      <button type="button" className="botao secundario" onClick={apagar}>Apagar meus dados deste aparelho</button>{" "}
      <span role="status">{feito && "Pronto, tudo foi apagado."}</span>
    </p>
  );
}
