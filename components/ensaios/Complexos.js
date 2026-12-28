"use client";
import { useState } from "react";
import { numero } from "@/data/ensaiar";
import { cartesiano, potencias, raizes, vezes } from "@/data/exatas";
import { Regua } from "../Regua";
import { Contas, Escolha, Nomes, Resposta, Vetor, f1 } from "./pecas";

const M = 480; // metade do quadro
const n = numero;
const algebrica = (z) => { const [a, b] = cartesiano(z).map((x) => Math.round(x * 100) / 100); return `${n(a)} ${b < 0 ? "−" : "+"} ${n(Math.abs(b))}i`; };
const alvos = [30, 45, 60, 120, 135, 150].flatMap((a) => [a, -a]);

export function Complexos() {
  const [modo, setModo] = useState("vezes");
  const [z, setZ] = useState({ r: 1.5, a: 30 });
  const [w, setW] = useState({ r: 2, a: 90 });
  const [k, setK] = useState(5);
  const zp = modo === "potencias" ? { ...z, r: Math.min(1.25, z.r) } : z; // para a espiral caber no quadro
  const prod = vezes(z, w), lista = modo === "potencias" ? potencias(zp, k) : modo === "raizes" ? raizes(z, k) : [];
  const alcance = modo === "vezes" ? Math.max(2, z.r, w.r, prod.r) : Math.max(1.2, z.r * (modo === "raizes" ? 1 : 0), ...lista.map((x) => x.r));
  const u = (M - 70) / alcance, P = (c) => { const [a, b] = cartesiano(c); return [a * u, -b * u]; };
  const setas = modo === "vezes" ? [[z, "z", "a"], [w, "w", "b"], [prod, "z · w", "c"]] : modo === "potencias" ? lista.map((c, i) => [c, i ? `z${[..."" + (i + 1)].map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join("")}` : "z", i ? "c" : "a"]) : [[z, "z", "a"], ...lista.map((c, i) => [c, `${i + 1}ª`, "b"])];
  const raio = modo === "raizes" ? lista[0].r * u : u;
  const par = (c, set, nome, max) => [
    <Regua key={`${nome}r`} rotulo={<>|{nome}| = {n(c.r)}</>} nome={`Módulo de ${nome}`} texto={n(c.r)} valor={c.r} de={0.2} ate={max} ima={0.5} mudar={(r) => set({ ...c, r })} />,
    <Regua key={`${nome}a`} rotulo={<>arg {nome} = {n(c.a)}°</>} nome={`Argumento de ${nome}`} texto={`${n(c.a)} graus`} valor={c.a} de={-180} ate={180} ima={15} alvos={alvos} mudar={(a) => set({ ...c, a })} />,
  ];
  return (
    <div className="graf ens">
      <Escolha legenda="O que fazer" opcoes={[["vezes", "Multiplicar"], ["potencias", "Potências"], ["raizes", "Raízes"]]} valor={modo} mudar={setModo} />
      <div className="graf-quadro">
        <svg viewBox={`${-M} ${-M} ${2 * M} ${2 * M}`} role="img" aria-label={`Plano complexo. ${modo === "vezes" ? `z = ${algebrica(z)}, w = ${algebrica(w)}, produto ${algebrica(prod)}` : `${modo === "raizes" ? "Raízes" : "Potências"} de z: ${lista.map(algebrica).join("; ")}`}`}>
          <path className="graf-eixos" d={`M${-M},0H${M}M0,${M}V${-M}`} />
          <circle className="ens-arco ens-vazio" r={f1(raio)} strokeDasharray="8 10" />
          {modo === "raizes" && k > 2 && <path className="ens-arco" d={`M${lista.map((c) => P(c).map(f1).join(",")).join("L")}Z`} />}
          {setas.map(([c, , cor], i) => { const [x, y] = P(c); return <Vetor key={i} x={0} y={0} dx={x} dy={y} cor={`ens-${cor}`} />; })}
          <Nomes caixa={[-M, -M, M, M]} pontos={setas.map(([c, nome, cor]) => [...P(c), nome, `ens-nome-${cor}`, c.a])} />
          <text x={M - 8} y="-20" textAnchor="end">Re</text><text x="18" y={-M + 30}>Im</text>
        </svg>
        <p className="sim-nota">{modo === "raizes" ? "Pontilhado: a circunferência onde ficam todas as raízes." : "Pontilhado: circunferência de raio 1."}</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre={modo === "vezes" ? "Produto z · w" : modo === "potencias" ? `z elevado a ${k}` : `Raízes de ordem ${k}: 1ª raiz`}>{algebrica(modo === "vezes" ? prod : modo === "potencias" ? lista.at(-1) : lista[0])}</Resposta>
        <div className="graf-coefs ens-largo">
          {par(zp, setZ, "z", modo === "potencias" ? 1.25 : 2)}
          {modo === "vezes" ? par(w, setW, "w", 2) : <Regua rotulo={<><i>n</i> = {k}</>} nome="Expoente ou ordem da raiz" texto={String(k)} valor={k} de={2} ate={8} ima={1} mudar={(x) => setK(Math.round(x))} />}
        </div>
        <Contas linhas={[
          ["Forma algébrica", `z ≈ ${algebrica(zp)}`, ...(modo === "vezes" ? [`w ≈ ${algebrica(w)}`] : [])],
          ...(modo === "vezes" ? [["Módulos se multiplicam", `${n(z.r)} · ${n(w.r)} ≈ ${n(prod.r)}`], ["Argumentos se somam", `${n(z.a)}° + (${n(w.a)}°) → ${n(prod.a)}°`]]
            : modo === "potencias" ? [["Fórmula de De Moivre", "z^{n} = |z|^{n} · (cos nθ + i sen nθ)"], ["Módulo e argumento", `${n(zp.r)}^{${k}} ≈ ${n(lista.at(-1).r)}; ${k} · (${n(zp.a)}°) → ${n(lista.at(-1).a)}°`]]
              : [["Módulo de todas as raízes", `|z|^{1/n} ≈ ${n(lista[0].r)}`], ["Ângulo entre vizinhas", `360° ÷ ${k} ≈ ${n(360 / k)}°`]]),
        ]} />
        <p className="sim-regra">{modo === "vezes" ? "Multiplicar por w é girar pelo ângulo de w e esticar pelo módulo de w. Com |w| = 1, só gira." : modo === "potencias" ? "Com |z| = 1, as potências andam na circunferência. Abaixo de 1, caem em espiral para o zero." : k > 2 ? "As raízes são os vértices de um polígono regular com centro na origem." : "As duas raízes quadradas são opostas."}</p>
      </div>
    </div>
  );
}
