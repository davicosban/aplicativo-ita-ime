"use client";
import { useState } from "react";
import { escrita, formas, silogismo } from "@/data/ensaiar";
import { Escolha } from "./pecas";

const temas = [
  ["mortais", "Gregos e mortais", [["grego", "gregos"], ["humano", "humanos"], ["mortal", "mortais"]]],
  ["gatos", "Gatos e felinos", [["gato", "gatos"], ["felino", "felinos"], ["carnívoro", "carnívoros"]]],
  ["poetas", "Poetas e leitores", [["poeta", "poetas"], ["leitor", "leitores"], ["estudante", "estudantes"]]],
];
// centro de cada região dos três círculos (bits: 1, 2 e 4)
const regioes = { 1: [-165, -95], 2: [165, -95], 4: [0, 200], 3: [0, -125], 5: [-105, 70], 6: [105, 70], 7: [0, 0] };

export function Silogismo() {
  const [tema, setTema] = useState("mortais");
  const [q, setQ] = useState({ q1: "todo", q2: "todo", q3: "todo", troca: false });
  const mudar = (k) => (x) => setQ({ ...q, [k]: x });
  const [A, B, C] = temas.find((t) => t[0] === tema)[2], r = silogismo(q);
  const frases = [escrita(q.q1, A, B), q.troca ? escrita(q.q2, C, B) : escrita(q.q2, B, C), escrita(q.q3, A, C)];
  return (
    <div className="graf ens">
      <Escolha legenda="Assunto" opcoes={temas} valor={tema} mudar={setTema} />
      <div className="graf-quadro">
        <svg viewBox="-330 -330 660 680" role="img" aria-label={r.valido ? "Um mundo em que as premissas valem, e a conclusão também" : "Um mundo em que as premissas valem, mas a conclusão é falsa"}>
          {[[A, -95, -55, -190, -285, "a"], [B, 95, -55, 190, -285, "c"], [C, 0, 110, 0, 325, "b"]].map(([nome, cx, cy, tx, ty, cor]) => <g key={cor}><circle className={`ens-circulo ens-${cor}`} cx={cx} cy={cy} r="180" /><text className={`ens-nome-${cor}`} x={tx} y={ty} textAnchor="middle">{nome[1]}</text></g>)}
          {r.mundo.map((x) => <circle key={x} className="sim-bola" cx={regioes[x][0]} cy={regioes[x][1]} r="15" />)}
        </svg>
        <p className="sim-nota">Cada ponto é alguém que existe em um mundo onde as premissas são verdadeiras. {r.valido ? "Em todos os mundos assim, a conclusão também vale." : "Neste, a conclusão falha."}</p>
      </div>
      <div className="graf-lado">
        <ol className="ens-premissas">
          <li>{frases[0]}.</li><li>{frases[1]}.</li><li><b>Logo,</b> {frases[2][0].toLowerCase()}{frases[2].slice(1)}.</li>
        </ol>
        <p className="graf-lei"><output>{r.valido ? "Argumento válido" : "Argumento inválido"}</output></p>
        <p>{r.valido ? "Se as premissas forem verdadeiras, a conclusão não tem como ser falsa." : r.sempre ? "Com essas premissas, a conclusão é sempre falsa." : "As premissas não obrigam a conclusão, mesmo que ela seja verdadeira na vida real."}</p>
        <Escolha legenda="1ª premissa" opcoes={formas} valor={q.q1} mudar={mudar("q1")} />
        <Escolha legenda="2ª premissa" opcoes={formas} valor={q.q2} mudar={mudar("q2")} />
        <Escolha legenda="Ordem da 2ª premissa" opcoes={[[false, `${B[1]}, ${C[1]}`], [true, `${C[1]}, ${B[1]}`]]} valor={q.troca} mudar={mudar("troca")} />
        <Escolha legenda="Conclusão" opcoes={formas} valor={q.q3} mudar={mudar("q3")} />
        <p className="sim-regra">Validade é sobre a forma, não sobre o assunto: troque o assunto e o resultado não muda. Como em Aristóteles, nenhum dos três grupos é vazio.</p>
      </div>
    </div>
  );
}
