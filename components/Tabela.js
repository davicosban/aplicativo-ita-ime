"use client";
import { useRef, useState } from "react";
import { elementos, familias } from "@/data/elementos";

const numero = (x, casas) => x.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
const massa = (e) => (e.isotopo ? `[${e.massa}]` : numero(e.massa, 2));
const medidas = {
  en: { nome: "Eletronegatividade", nota: "Escala de Pauling. Cresce para a direita e para cima. Traço: sem valor nesta escala.", ver: (e) => numero(e.en, 2) },
  ei: { nome: "1ª energia de ionização", nota: "Em kJ/mol. Cresce para a direita e para cima, com exceções como B depois do Be e O depois do N.", ver: (e) => numero(e.ei, 0) },
};
for (const [id, m] of Object.entries(medidas)) {
  const v = elementos.map((e) => e[id]).filter((x) => x != null);
  m.parte = (e) => (e[id] - Math.min(...v)) / (Math.max(...v) - Math.min(...v));
}

// lantanídeos e actinídeos vão para baixo, a partir da coluna 4
const lugar = (e) => (e.grupo ? { gridColumn: e.grupo + 1, gridRow: e.periodo + 1 } : { gridColumn: ((e.z - 57) % 32) + 4, gridRow: e.periodo + 4 });
const coluna = (e) => e.grupo || ((e.z - 57) % 32) + 3;
const fila = (e) => (e.grupo ? e.periodo : e.periodo + 2);

function Configuracao({ texto }) {
  return texto.split(" ").map((p, i) => {
    const [, nivel, n] = p.match(/^(\d[spdf])(\d+)$/) ?? [null, p];
    return <span key={i}>{i > 0 && " "}{nivel}{n && <sup>{n}</sup>}</span>;
  });
}

export function Tabela() {
  const [z, setZ] = useState(26);
  const [modo, setModo] = useState("");
  const botoes = useRef({});
  const e = elementos[z - 1];
  const medida = medidas[modo];
  const familia = familias.find((f) => f.id === modo);

  // setas do teclado andam pela tabela, pulando os espaços vazios
  const andar = (ev) => {
    const passo = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[ev.key];
    if (!passo) return;
    ev.preventDefault();
    const [x, y] = passo;
    const perto = elementos
      .filter((o) => (x ? fila(o) === fila(e) && (coluna(o) - coluna(e)) * x > 0 : coluna(o) === coluna(e) && (fila(o) - fila(e)) * y > 0))
      .sort((a, b) => Math.abs(coluna(a) - coluna(e)) + Math.abs(fila(a) - fila(e)) - Math.abs(coluna(b) - coluna(e)) - Math.abs(fila(b) - fila(e)))[0];
    if (!perto) return;
    setZ(perto.z);
    botoes.current[perto.z].focus();
  };

  return (
    <>
      <div className="mostrar">
        <label>Mostrar na tabela
          <select value={modo} onChange={(ev) => setModo(ev.target.value)}>
            <option value="">Massas atômicas</option>
            <optgroup label="Propriedades">{Object.entries(medidas).map(([id, m]) => <option key={id} value={id}>{m.nome}</option>)}</optgroup>
            <optgroup label="Famílias">{familias.map((f) => <option key={f.id} value={f.id}>{f.nome}</option>)}</optgroup>
          </select>
        </label>
        <p role="status">{(medida ?? familia)?.nota ?? "Massas arredondadas em duas casas. Entre colchetes, o número de massa de um isótopo, para elementos sem massa padrão."}</p>
      </div>

      <div className="elemento" role="status">
        <p className="simbolo-quimico">{e.simbolo}</p>
        <div>
          <h2>{e.nome}</h2>
          <p>{e.grupo ? `Grupo ${e.grupo}, ` : e.z < 89 ? "Lantanídeo, " : "Actinídeo, "}{e.periodo}º período</p>
        </div>
        <dl>
          <div><dt>Número atômico</dt><dd>{e.z}</dd></div>
          <div><dt>Massa</dt><dd>{massa(e)}{!e.isotopo && " u"}</dd></div>
          <div><dt>Eletronegatividade</dt><dd>{e.en == null ? "sem valor" : medidas.en.ver(e)}</dd></div>
          <div><dt>1ª ionização</dt><dd>{e.ei == null ? "sem valor" : `${medidas.ei.ver(e)} kJ/mol`}</dd></div>
          <div className="larga"><dt>Configuração eletrônica</dt><dd><Configuracao texto={e.configuracao} /></dd></div>
        </dl>
      </div>

      <div className="rolar" role="group" aria-label="Tabela periódica: use as setas do teclado para andar" onKeyDown={andar}>
        <div className="tabela-periodica" data-familia={familia ? "" : undefined}>
          {Array.from({ length: 18 }, (_, i) => <span key={i} className="eixo" aria-hidden style={{ gridColumn: i + 2, gridRow: 1 }}>{i + 1}</span>)}
          {Array.from({ length: 7 }, (_, i) => <span key={i} className="eixo" aria-hidden style={{ gridColumn: 1, gridRow: i + 2 }}>{i + 1}</span>)}
          <span className="eixo faixa-f" aria-hidden style={{ gridColumn: 4, gridRow: 7 }}>57 a 71</span>
          <span className="eixo faixa-f" aria-hidden style={{ gridColumn: 4, gridRow: 8 }}>89 a 103</span>
          {elementos.map((o) => {
            const sem = medida && o[modo] == null;
            const dentro = familia?.tem(o);
            return (
              <button
                key={o.z}
                ref={(el) => { botoes.current[o.z] = el; }}
                type="button"
                tabIndex={o.z === z ? 0 : -1}
                aria-pressed={o.z === z}
                aria-label={`${o.nome}, ${o.simbolo}, número ${o.z}${medida ? `, ${sem ? "sem valor" : medida.ver(o)}` : ""}${dentro ? `, ${familia.nome}` : ""}`}
                data-dentro={dentro || undefined}
                style={{ ...lugar(o), ...(medida && !sem && { "--cor": `${Math.round(6 + 36 * medida.parte(o))}%` }) }}
                onClick={() => setZ(o.z)}
              >
                <small>{o.z}</small>
                <b>{o.simbolo}</b>
                <small>{medida ? (sem ? "–" : medida.ver(o)) : massa(o)}</small>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
