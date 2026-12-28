"use client";
import { useState } from "react";
import { acoes, frase, receita, sujeitos, tempos } from "@/data/ensaiar";
import { Escolha } from "./pecas";

export function Verbo() {
  const [e, setE] = useState({ tempo: "pp", sujeito: "she", acao: "write", forma: "+" });
  const mudar = (k) => (x) => setE({ ...e, [k]: x });
  const tempo = tempos.find((t) => t.id === e.tempo), m = tempo.marca;
  const texto = frase({ ...e, tempo, acao: acoes.find((a) => a.id === e.acao) });
  const x = (p) => p * 10;
  return (
    <div className="graf ens ens-texto">
      <Escolha legenda="Tempo verbal" opcoes={tempos.map((t) => [t.id, t.nome])} valor={e.tempo} mudar={mudar("tempo")} />
      <div className="ens-palco">
        <output className="ens-frase" lang="en">{texto}</output>
        <svg viewBox="0 -110 1000 200" role="img" aria-label={`Linha do tempo do ${tempo.nome}. ${tempo.uso}`}>
          <path className="opt-eixo" d="M10,0H985m-22,-14l22,14l-22,14" />
          <path className="ens-agora" d="M500,-60V24" /><text x="500" y="62" textAnchor="middle">now</text>
          <text x="10" y="62">past</text><text x="985" y="62" textAnchor="end">future</text>
          {m.incerto && <path className="ens-incerto" d={`M${x(m.incerto[0])},0H${x(m.ate)}`} />}
          {m.incerto && <text className="ens-nome-b" x={x(47)} y="-26" textAnchor="end">before now</text>}
          {m.faixa && <path className="ens-faixa" d={`M${x(m.faixa[0])},0H${x(m.faixa[1])}`} />}
          {m.de && <path className="ens-arco" d={`M${x(m.de)},-14Q${x((m.de + m.pontos[0]) / 2)},-90 ${x(m.pontos[0])},-22`} />}
          {m.pontos?.map((p) => <circle key={p} className="ens-b" cx={x(p)} r="15" />)}
          {m.corte && <><path className="ens-corte" d={`M${x(m.corte)},-46V30`} /><text className="ens-nome-a" x={x(m.corte)} y="-62" textAnchor="middle">{m.legenda}</text></>}
        </svg>
      </div>
      <div className="graf-lado">
        <Escolha legenda="Sujeito" opcoes={sujeitos} valor={e.sujeito} mudar={mudar("sujeito")} />
        <Escolha legenda="Verbo" opcoes={acoes.map((a) => [a.id, a.id])} valor={e.acao} mudar={mudar("acao")} />
        <Escolha legenda="Forma" opcoes={[["+", "Afirmação"], ["-", "Negação"], ["?", "Pergunta"]]} valor={e.forma} mudar={mudar("forma")} />
        <dl className="graf-ler sim-contas"><div><dt>Quando usar</dt><dd>{tempo.uso}</dd></div><div><dt>Como montar</dt><dd>{receita[e.tempo]}</dd></div></dl>
      </div>
    </div>
  );
}
