"use client";
import { createContext, use, useEffect, useState } from "react";
import { useGuardado } from "./guardado";

const nenhum = [];
const Escolha = createContext(null);
const CURTA = 30;

// Esconde o que já foi assistido ou é longo. A lista de assistidas é a do momento do toque:
// assim uma aula marcada agora não some debaixo do dedo.
export function Filtro({ itens, children }) {
  const vistos = useGuardado("vistos", nenhum);
  const [novas, setNovas] = useState(null);
  const [curtas, setCurtas] = useState(false);
  const passa = (v) => !(novas?.has(v.id)) && !(curtas && !(v.min <= CURTA));
  const ligado = !!novas || curtas;
  const restam = ligado ? itens.filter(passa).length : 0;
  const temVista = itens.some((v) => vistos.includes(v.id));
  const temCurta = itens.some((v) => v.min <= CURTA) && itens.some((v) => !(v.min <= CURTA));

  return (
    <Escolha value={ligado ? passa : null}>
      {(temVista || temCurta || ligado) && (
        <fieldset className="filtro">
          <legend>Mostrar só</legend>
          {(temVista || novas) && <label><input type="checkbox" checked={!!novas} onChange={(e) => setNovas(e.target.checked ? new Set(vistos) : null)} />O que falta assistir</label>}
          {(temCurta || curtas) && <label><input type="checkbox" checked={curtas} onChange={(e) => setCurtas(e.target.checked)} />Até {CURTA} minutos</label>}
          <p role="status">{ligado && (restam ? `${restam} de ${itens.length}` : "Nada sobrou com esse filtro.")}</p>
        </fieldset>
      )}
      {children}
    </Escolha>
  );
}

// some inteiro quando nenhum dos seus itens passa no filtro
export function Cabe({ de, como: Tag = "div", ...resto }) {
  const passa = use(Escolha);
  return passa && !de.some(passa) ? null : <Tag {...resto} />;
}

// a aula aberta pela busca: a página chega nela e a destaca
export function Aula({ v, children }) {
  const [achada, setAchada] = useState(false);
  useEffect(() => setAchada(location.hash === `#v-${v.id}`), [v.id]);
  return <Cabe de={[v]} como="figure" id={`v-${v.id}`} data-achada={achada || undefined}>{children}</Cabe>;
}
