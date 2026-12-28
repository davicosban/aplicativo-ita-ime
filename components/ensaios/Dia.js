"use client";
import { useState } from "react";
import { dataDe, estacoes, numero, solDoDia } from "@/data/ensaiar";
import { Regua } from "../Regua";
import { Contas, Escolha, Resposta } from "./pecas";

const R = 250;
const datas = [[80, "21 de março"], [172, "21 de junho"], [266, "23 de setembro"], [355, "21 de dezembro"]];
const cidades = [[-1.45, "Belém"], [-15.8, "Brasília"], [-23.55, "São Paulo"], [-30.03, "Porto Alegre"], [38.72, "Lisboa"]];
const relogio = (h) => { const m = Math.round(h * 60); return m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m / 60} h`; };

export function Dia() {
  const [dia, setDia] = useState(172);
  const [lat, setLat] = useState(-23.55);
  const s = solDoDia({ dia, lat }), [sul, norte] = estacoes(dia), n = numero;
  const d = (s.dec * Math.PI) / 180, f1 = (x) => x.toFixed(1);
  // sol à esquerda: o polo Norte pende para ele quando a declinação é positiva
  const eixo = [-Math.sin(d), -Math.cos(d)], lado = [-Math.cos(d), Math.sin(d)];
  const ponto = (l, u) => { const a = (l * Math.PI) / 180; return [R * (Math.sin(a) * eixo[0] + u * Math.cos(a) * lado[0]), R * (Math.sin(a) * eixo[1] + u * Math.cos(a) * lado[1])]; };
  const reta = (a, b) => `M${f1(a[0])},${f1(a[1])}L${f1(b[0])},${f1(b[1])}`;
  const paralelo = (l) => reta(ponto(l, 1), ponto(l, -1));
  // onde o paralelo cruza a sombra: a parte iluminada vai de u = 1 até cos do meio dia de luz
  const u = Math.cos((s.meia * Math.PI) / 180), meio = ponto(lat, u);
  const onde = `${n(Math.abs(lat))}° ${lat < 0 ? "Sul" : lat > 0 ? "Norte" : ""}`;
  const estacao = Math.abs(lat) < 0.005 ? "dia e noite iguais o ano todo" : `${lat < 0 ? sul : norte} no hemisfério ${lat < 0 ? "Sul" : "Norte"}`;
  const perto = datas.find(([x]) => Math.abs(x - dia) < 1)?.[0], cidade = cidades.find(([x]) => x === lat)?.[0];
  return (
    <div className="graf ens">
      <Escolha legenda="Data" opcoes={datas} valor={perto} mudar={setDia} />
      <Escolha legenda="Lugar" opcoes={cidades} valor={cidade} mudar={setLat} />
      <div className="graf-quadro">
        <svg viewBox="-460 -330 800 660" role="img" aria-label={`Terra em ${dataDe(dia)}, com o paralelo de ${onde}: ${relogio(s.horas)} de luz`}>
          {[-180, -60, 60, 180].map((y) => <path key={y} className="ens-luz" d={`M-450,${y}H-320m-24,-14l24,14l-24,14`} />)}
          <text className="ens-nome-b" x="-385" y="6" textAnchor="middle">Sol</text>
          <circle className="ens-terra" r={R} />
          <path className="ens-noite" d={`M0,${-R}A${R},${R} 0 0 1 0,${R}Z`} />
          {[-66.55, -23.45, 23.45, 66.55].map((l) => <path key={l} className="graf-assintota" d={paralelo(l)} />)}
          <path className="ens-equador" d={paralelo(0)} />
          <path className="ens-polo" d={reta([eixo[0] * R * 1.14, eixo[1] * R * 1.14], [-eixo[0] * R * 1.14, -eixo[1] * R * 1.14])} />
          {s.horas > 0 && <path className="ens-linha-b" d={reta(ponto(lat, 1), meio)} />}
          {s.horas < 24 && <path className="ens-linha-a" d={reta(meio, ponto(lat, -1))} />}
          <text x={f1(eixo[0] * R * 1.24)} y={f1(eixo[1] * R * 1.24)} dominantBaseline="central" textAnchor="middle">N</text>
          <text x={f1(-eixo[0] * R * 1.24)} y={f1(-eixo[1] * R * 1.24)} dominantBaseline="central" textAnchor="middle">S</text>
        </svg>
        <p className="sim-nota">A linha grossa é o paralelo do lugar: <span className="ens-nome-b">parte com luz</span> e <span className="ens-nome-a">parte no escuro</span>. Pontilhados: trópicos e círculos polares.</p>
      </div>
      <div className="graf-lado">
        <Resposta sobre={estacao[0].toUpperCase() + estacao.slice(1)}>{s.horas === 24 ? "Sol o dia inteiro" : s.horas === 0 ? "O Sol não nasce" : `${relogio(s.horas)} de luz`}</Resposta>
        <div className="graf-coefs ens-largo">
          <Regua rotulo={dataDe(dia)} nome="Dia do ano" texto={dataDe(dia)} valor={dia} de={1} ate={365} ima={1} mudar={(x) => setDia(Math.round(x))} />
          <Regua rotulo={onde} nome="Latitude" texto={onde} valor={lat} de={-90} ate={90} ima={5} alvos={[-66.55, -23.45, 23.45, 66.55]} mudar={setLat} />
        </div>
        <Contas linhas={[
          ["Sol a pino ao meio-dia em", `${n(Math.abs(s.dec))}° ${Math.abs(s.dec) < 0.005 ? "(Equador)" : s.dec < 0 ? "Sul" : "Norte"}`],
          ["Altura do Sol ao meio-dia no lugar", s.horas === 0 ? "abaixo do horizonte" : `≈ ${n(s.altura)}°`],
          ["Noite", relogio(24 - s.horas)],
        ]} />
        <p className="sim-regra">A causa das estações é a inclinação do eixo da Terra, de cerca de 23,5°, e não a distância até o Sol. Conta sem o efeito da atmosfera, que soma alguns minutos de luz.</p>
      </div>
    </div>
  );
}
