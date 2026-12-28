"use client";
import { useState } from "react";
import { numero } from "@/data/ensaiar";
import { pe, triangulo } from "@/data/exatas";
import { Regua } from "../Regua";
import { Contas, Escolha, Nomes, Resposta, f1 } from "./pecas";

const pontos = {
  G: ["Baricentro", "encontro das medianas", "Divide cada mediana em duas partes: a que sai do vértice é o dobro da outra. Está sempre dentro do triângulo."],
  I: ["Incentro", "encontro das bissetrizes", "Fica à mesma distância dos três lados: é o centro da circunferência inscrita. Está sempre dentro."],
  O: ["Circuncentro", "encontro das mediatrizes", "Fica à mesma distância dos três vértices: é o centro da circunferência circunscrita."],
  H: ["Ortocentro", "encontro das alturas", "No triângulo retângulo, é o vértice do ângulo reto."],
  todos: ["Reta de Euler", "os quatro juntos", "G, O e H ficam sempre na mesma reta, com GH = 2 · GO. O incentro só entra nela se o triângulo for isósceles."],
};
const formas = [["eq", "Equilátero", 60, 60], ["iso", "Isósceles", 70, 70], ["ret", "Retângulo", 90, 35], ["obt", "Obtusângulo", 115, 35]];
const n = numero;

export function Triangulo() {
  const [qual, setQual] = useState("G");
  const [{ A, B }, setAng] = useState({ A: 70, B: 50 });
  const t = triangulo(A, B), vs = [t.v.A, t.v.B, t.v.C];
  const mudar = (k) => (x) => { const o = k === "A" ? B : A, y = Math.min(140, x), outro = Math.min(o, 160 - y); setAng(k === "A" ? { A: y, B: outro } : { B: y, A: outro }); };
  const vistos = qual === "todos" ? ["G", "O", "H", "I"] : [qual];
  const roda = qual === "O" ? [t.O, t.R] : qual === "I" ? [t.I, t.r] : null;
  // enquadra o triângulo, os pontos e a circunferência
  const tudo = [...vs, ...vistos.map((k) => t[k]), ...(roda ? [[roda[0][0] - roda[1], roda[0][1] - roda[1]], [roda[0][0] + roda[1], roda[0][1] + roda[1]]] : [])];
  const [x0, x1, y0, y1] = [Math.min(...tudo.map((p) => p[0])), Math.max(...tudo.map((p) => p[0])), Math.min(...tudo.map((p) => p[1])), Math.max(...tudo.map((p) => p[1]))];
  const esc = Math.min(780 / (x1 - x0), 600 / (y1 - y0)), P = ([x, y]) => [(x - (x0 + x1) / 2) * esc, -(y - (y0 + y1) / 2) * esc];
  const reta = (...ps) => `M${ps.map((p) => P(p).map(f1).join(",")).join("L")}`;
  const lados = [[0, 1, 2], [1, 2, 0], [2, 0, 1]].map(([i, j, k]) => [vs[i], vs[j], vs[k]]);
  const meio = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const cevianas = {
    G: () => lados.map(([v, a, b]) => reta(v, meio(a, b))),
    I: () => lados.map(([v, a, b]) => { const p = Math.hypot(b[0] - v[0], b[1] - v[1]), q = Math.hypot(a[0] - v[0], a[1] - v[1]); return reta(v, [0, 1].map((k) => (p * a[k] + q * b[k]) / (p + q))); }),
    O: () => lados.map(([, a, b]) => reta(meio(a, b), t.O)),
    H: () => lados.map(([v, a, b]) => { const f = pe(v, a, b); return reta(f, v) + reta(v, t.H) + reta(f, t.H); }),
    todos: () => [],
  }[qual]();
  const maior = Math.max(A, B, t.Cg), reto = Math.abs(maior - 90) < 0.005, iguais = (x, y) => Math.abs(x - y) < 0.005;
  const equi = iguais(A, B) && iguais(B, t.Cg);
  const tipo = `${equi ? "Equilátero" : iguais(A, B) || iguais(B, t.Cg) || iguais(A, t.Cg) ? "Isósceles" : "Escaleno"}${equi ? "" : reto ? " e retângulo" : maior > 90 ? " e obtusângulo" : " e acutângulo"}`;
  const onde = reto ? (qual === "O" ? "no meio da hipotenusa" : "no vértice do ângulo reto") : maior > 90 ? "fora do triângulo" : "dentro do triângulo";
  const centro = P([(vs[0][0] + vs[1][0] + vs[2][0]) / 3, vs[2][1] / 3]), dir = (p) => { const [x, y] = P(p); return (Math.atan2(centro[1] - y, x - centro[0]) * 180) / Math.PI; };
  const forma = formas.find(([, , a, b]) => a === A && b === B)?.[0];
  return (
    <div className="graf ens">
      <Escolha legenda="Ponto" opcoes={Object.entries(pontos).map(([k, [nome]]) => [k, nome])} valor={qual} mudar={setQual} />
      <Escolha legenda="Triângulo" opcoes={formas} valor={forma} mudar={(id) => { const [, , a, b] = formas.find((f) => f[0] === id); setAng({ A: a, B: b }); }} />
      <div className="graf-quadro">
        <svg viewBox="-480 -390 960 780" role="img" aria-label={`Triângulo com ângulos de ${n(A)}, ${n(B)} e ${n(t.Cg)} graus. ${pontos[qual][0]}: ${pontos[qual][1]}`}>
          <path className="ens-chao" d={`${reta(...vs)}Z`} />
          {roda && <circle className="ens-arco ens-vazio" cx={f1(P(roda[0])[0])} cy={f1(P(roda[0])[1])} r={f1(roda[1] * esc)} />}
          {cevianas.map((d, i) => <path key={i} className="ens-ceviana" d={d} />)}
          {qual === "todos" && !equi && <path className="ens-linha-a" d={reta(t.O, t.H)} />}
          {vistos.map((k) => <circle key={k} className={k === "I" ? "ens-c" : "ens-b"} cx={f1(P(t[k])[0])} cy={f1(P(t[k])[1])} r="13" />)}
          <Nomes caixa={[-480, -390, 480, 390]} pontos={[...vs.map((p, i) => [...P(p), "ABC"[i], undefined, dir(p)]), ...(qual === "todos" && equi ? [[...P(t.G), "G, O, H, I", "ens-nome-b", 90]] : vistos.map((k) => [...P(t[k]), k, k === "I" ? "ens-nome-c" : "ens-nome-b", 60]))]} />
        </svg>
        <p className="sim-nota">O desenho se ajusta para caber no quadro.</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre={tipo}>{pontos[qual][0]}{"OH".includes(qual) ? `: ${onde}` : ""}</Resposta>
        <div className="graf-coefs">
          <Regua rotulo={<>A = {n(A)}°</>} nome="Ângulo A" texto={`${n(A)} graus`} valor={A} de={20} ate={140} ima={5} alvos={[180 - 2 * B, 90 - B, B, (180 - B) / 2]} mudar={mudar("A")} />
          <Regua rotulo={<>B = {n(B)}°</>} nome="Ângulo B" texto={`${n(B)} graus`} valor={B} de={20} ate={140} ima={5} alvos={[180 - 2 * A, 90 - A, A, (180 - A) / 2]} mudar={mudar("B")} />
        </div>
        <Contas linhas={[
          ["Terceiro ângulo", `C = 180° − ${n(A)}° − ${n(B)}° = ${n(t.Cg)}°`],
          [pontos[qual][0], pontos[qual][1][0].toUpperCase() + pontos[qual][1].slice(1)],
          ...(qual === "I" ? [["Raio da inscrita", "r = área ÷ semiperímetro"]] : qual === "O" ? [["Raio da circunscrita", "2R = a ÷ sen A = b ÷ sen B = c ÷ sen C"]] : []),
        ]} />
        <p>{pontos[qual][2]}</p>
      </div>
    </div>
  );
}
