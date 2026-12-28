"use client";
import Link from "next/link";
import { useMemo } from "react";
import { contasValidas } from "@/data/contas";
import { diagnosticosValidos, fracas, treinoDeHoje } from "@/data/nivel";
import { hojeIso, valido } from "@/data/plano";
import { gravar, lerGuardado, useGuardado } from "./guardado";

const vazio = {}, nenhum = [];
export const juntarNomes = (l) => l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} e ${l.at(-1)}`;

export const useDiagnostico = (carta) => {
  const guardado = useGuardado("diagnostico", vazio);
  return useMemo(() => diagnosticosValidos(guardado)[carta] ?? null, [guardado, carta]);
};

// o resultado por matéria e o que fazer com ele
export function Resultado({ d, carta, base, materias, treinos }) {
  const guardado = useGuardado(`plano-${carta}`, null);
  const contas = useGuardado("contas", vazio);
  const hoje = hojeIso();
  const plano = valido(guardado) && guardado.prova > hoje ? guardado : null;
  const nome = (slug) => materias.find((m) => m.slug === slug)?.nome;
  const linhas = materias.filter((m) => d.notas[m.slug]);
  // só entra no plano o que faz parte dele
  const pior = fracas(d).filter(nome), foco = plano ? pior.filter((s) => plano.materias.includes(s)) : pior;
  const nomes = juntarNomes(pior.map(nome));
  const ajustado = plano && foco.length > 0 && foco.length === plano.foco?.length && foco.every((s) => plano.foco.includes(s));
  const treino = treinoDeHoje(treinos, contasValidas(contas), d, hoje);
  const ajustar = () => gravar(`plano-${carta}`, { ...plano, foco, inicio: hoje, fora: lerGuardado("vistos") ?? nenhum });
  return (
    <div className="diagnosticado">
      <ul>
        {linhas.map((m) => {
          const [a, n] = d.notas[m.slug];
          return (
            <li key={m.slug} className="medida">
              <Link href={`${base}/aulas/${m.slug}`}>{m.nome}</Link>
              <span>{a} de {n}</span>
              <i className="medidor" style={{ "--parte": a / n }} />
            </li>
          );
        })}
      </ul>
      <p><strong>{pior.length ? `Comece por ${nomes}.` : "Nenhuma matéria ficou para trás."}</strong> São poucas questões por matéria: serve para escolher por onde começar, não para prever nota.</p>
      <div className="acoes">
        {plano && foco.length > 0 && !ajustado && <button type="button" className="botao" onClick={ajustar}>Dar prioridade a {juntarNomes(foco.map(nome))} no meu plano</button>}
        {plano && ajustado && <Link href={`${base}/aulas/plano`} className="botao">Ver o plano ajustado</Link>}
        {!plano && <Link href={`${base}/aulas/plano`} className="botao">Montar o plano com este resultado</Link>}
        <Link href={`${base}/aulas${treino.para}`} className="botao secundario">Treinar {treino.nome}</Link>
      </div>
      <p role="status" className="aviso">{ajustado && "O plano dá prioridade às matérias em que você errou mais."}</p>
    </div>
  );
}
