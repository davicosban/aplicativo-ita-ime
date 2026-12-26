"use client";
import { useEffect, useState } from "react";
import { simulados } from "@/data/simulados";
import { gravar, useGuardado } from "./guardado";

const relogio = (s) => [s / 3600, (s % 3600) / 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, "0")).join(":");
const tempo = (h) => `${Math.floor(h)} h${h % 1 ? ` ${Math.round((h % 1) * 60)}` : ""}`;

export function Simulado({ carta = "ita" }) {
  const vestibulares = simulados[carta];
  const primeiro = Object.keys(vestibulares)[0];
  // cada carta tem o seu simulado em andamento
  const chave = carta === "ita" ? "simulado" : `simulado-${carta}`;
  const salvar = (valor) => gravar(chave, valor);
  // fim: horário em que acaba; resta: segundos guardados na pausa. O relógio sobrevive a recarregar a página.
  const atual = useGuardado(chave, null);
  const [vest, setVest] = useState(primeiro);
  const [ano, setAno] = useState(vestibulares[primeiro].anos[0].ano);
  const [id, setId] = useState("");
  const [agora, setAgora] = useState(0);

  useEffect(() => {
    setAgora(Date.now());
    const t = setInterval(() => setAgora(Date.now()), 500);
    return () => clearInterval(t);
  }, []);

  const escolhido = atual?.vest ?? vest;
  const { anos, pagina } = vestibulares[escolhido] ?? vestibulares[primeiro];
  const edicao = anos.find((a) => a.ano === (atual?.ano ?? ano)) ?? anos[0];
  const prova = edicao.provas.find((p) => p.id === (atual?.id ?? id)) ?? edicao.provas[0];

  const gabaritos = edicao.gabaritos.filter((g) => !g.de || g.de === prova.id);

  if (!atual)
    return (
      <form
        className="simulado"
        onSubmit={(e) => {
          e.preventDefault();
          salvar({ vest, ano: edicao.ano, id: prova.id, fim: Date.now() + Math.round(prova.horas * 3600) * 1000 });
          setAgora(Date.now());
        }}
      >
        {Object.keys(vestibulares).length > 1 && <label>
          Vestibular
          <select
            value={vest}
            onChange={(e) => {
              setVest(e.target.value);
              setAno(vestibulares[e.target.value].anos[0].ano);
              setId("");
            }}
          >
            {Object.keys(vestibulares).map((v) => <option key={v}>{v}</option>)}
          </select>
        </label>}
        <label>
          Ano
          <select value={edicao.ano} onChange={(e) => setAno(anos.find((a) => String(a.ano) === e.target.value).ano)}>
            {anos.map((a) => <option key={a.ano}>{a.ano}</option>)}
          </select>
        </label>
        <label>
          Prova
          <select value={prova.id} onChange={(e) => setId(e.target.value)}>
            {edicao.provas.map((p) => (
              <option key={p.id} value={p.id}>{p.nome}, {tempo(p.horas)}</option>
            ))}
          </select>
        </label>
        <button type="submit" className="botao">Começar</button>
      </form>
    );

  const pausado = atual.resta != null;
  const resta = atual.encerrado ? 0 : pausado ? atual.resta : Math.max(0, Math.ceil((atual.fim - (agora || atual.fim)) / 1000));
  const acabou = atual.encerrado || (!pausado && agora > 0 && resta === 0);

  return (
    <div className="simulado-ativo">
      <h2>{escolhido} {edicao.ano}, {prova.nome}</h2>
      <p className="relogio" role="timer" aria-label={acabou ? "Encerrado" : relogio(resta)}>
        {/* a chave muda com o algarismo: só o que trocou gira */}
        {acabou ? "Encerrado" : [...relogio(resta)].map((c, i) => <span key={`${i}${c}`}>{c}</span>)}
      </p>
      <p>
        <a href={prova.arquivo ?? pagina} target="_blank" rel="noopener">{prova.arquivo ? "Abrir a prova em PDF" : `Abrir a página de provas: ${new URL(pagina).hostname.replace("www.", "")}`}</a>
        {!prova.arquivo && ` (procure a edição ${edicao.ano})`}
      </p>
      {acabou && (
        <ul>
          {!gabaritos.length && <li><a href={pagina} target="_blank" rel="noopener">Procurar o gabarito na página oficial</a></li>}
          {gabaritos.map((g) => (
            <li key={g.arquivo}><a href={g.arquivo} target="_blank" rel="noopener">{g.nome}</a></li>
          ))}
        </ul>
      )}
      <div className="acoes">
        {!acabou && (
          <>
            <button
              type="button"
              className="botao secundario"
              onClick={() => salvar(pausado
                ? { vest: atual.vest, ano: atual.ano, id: atual.id, fim: Date.now() + atual.resta * 1000 }
                : { vest: atual.vest, ano: atual.ano, id: atual.id, resta })}
            >
              {pausado ? "Continuar" : "Pausar"}
            </button>
            <button type="button" className="botao" onClick={() => salvar({ ...atual, encerrado: true })}>
              Encerrar e ver o gabarito
            </button>
          </>
        )}
        <button type="button" className="botao secundario" onClick={() => salvar(null)}>
          {acabou ? "Novo simulado" : "Desistir"}
        </button>
      </div>
    </div>
  );
}
