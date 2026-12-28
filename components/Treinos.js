import Link from "next/link";
import { temBiologia, temGeografia } from "@/data/pratica";
import { temTempo } from "@/data/tempo";

// a chamada dos treinos, igual nas páginas iniciais das quatro cartas
export function Treinos({ carta }) {
  const lista = [["Matemática", "matematica"], ["Física", "fisica"], ["Química", "quimica"], ...(temBiologia(carta) ? [["Biologia", "biologia"]] : []), ...(temTempo(carta) ? [["História", "historia"]] : []), ...(temGeografia(carta) ? [["Geografia", "geografia"]] : []), ["Português", "portugues"], ["Inglês", "ingles"], ["Contas", "contas"]];
  return (
    <>
      <p>Dez perguntas curtas por rodada. Errou, aparece a explicação.</p>
      <p className="acoes"><Link href={`${carta.base}/aulas/desafio-do-dia`} className="botao">Desafio do dia</Link>{lista.map(([nome, s]) => <Link key={s} href={`${carta.base}/aulas/treino-de-${s}`} className="botao secundario">{nome}</Link>)}</p>
    </>
  );
}
