import Link from "next/link";
import { temBiologia } from "@/data/pratica";

// a chamada dos treinos, igual nas páginas iniciais das quatro cartas
export function Treinos({ carta }) {
  const lista = [["Matemática", "matematica"], ["Física", "fisica"], ["Química", "quimica"], ...(temBiologia(carta) ? [["Biologia", "biologia"]] : []), ["Contas", "contas"]];
  return (
    <>
      <p>Problemas curtos, com números novos a cada rodada. Errou, aparece a equação base e a conta.</p>
      <p className="acoes"><Link href={`${carta.base}/aulas/desafio-do-dia`} className="botao">Desafio do dia</Link>{lista.map(([nome, s]) => <Link key={s} href={`${carta.base}/aulas/treino-de-${s}`} className="botao secundario">{nome}</Link>)}</p>
    </>
  );
}
