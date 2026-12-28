"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { cartaoValido, corrigir } from "@/data/cartao";
import { provaResolvida } from "@/data/provasresolvidas";
import { simulados } from "@/data/simulados";
import { gravar, lerGuardado, useGuardado } from "./guardado";
import { AbrirCartao, Cartao, Conferir, Correcao } from "./Cartao";
import { LinkErros } from "./Erros";
import { Resultados } from "./Resultados";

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
  const cartao = useMemo(() => cartaoValido(atual?.cartao), [atual]);
  // lê na hora de gravar: dois toques seguidos não perdem o primeiro
  const marcar = useCallback((i, letra) => {
    const a = lerGuardado(chave), c = cartaoValido(a?.cartao);
    if (!c) return;
    if (letra) c.r[i] = letra;
    else delete c.r[i];
    gravar(chave, { ...a, cartao: c });
  }, [chave]);
  const [vest, setVest] = useState(primeiro);
  const [ano, setAno] = useState(vestibulares[primeiro].anos[0].ano);
  const [id, setId] = useState("");
  const [agora, setAgora] = useState(0);

  // a lista de provas manda para uma edição: /simulado#IME/2025-2026
  useEffect(() => {
    let [v, a] = location.hash.slice(1).split("/");
    try { v = decodeURIComponent(v); } catch {}
    const achada = Object.hasOwn(vestibulares, v) && vestibulares[v].anos.find((x) => String(x.ano) === a);
    if (!achada) return;
    setVest(v);
    setAno(achada.ano);
  }, [vestibulares]);

  useEffect(() => {
    setAgora(Date.now());
    const t = setInterval(() => setAgora(Date.now()), 500);
    return () => clearInterval(t);
  }, []);

  const escolhido = atual?.vest ?? vest;
  const { anos, pagina } = vestibulares[escolhido] ?? vestibulares[primeiro];
  const edicao = anos.find((a) => a.ano === (atual?.ano ?? ano)) ?? anos[0];
  const prova = edicao.provas.find((p) => p.id === (atual?.id ?? id)) ?? edicao.provas[0];

  const resolvida = carta === "ita" ? provaResolvida(escolhido, edicao.ano, prova.id) : undefined;
  const gabaritos = edicao.gabaritos.filter((g) => !g.de || g.de === prova.id);

  if (!atual)
    return (
      <>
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
      <p className="termina">
        {tempo(prova.horas)} de prova{agora > 0 && `. Começando agora, termina às ${new Date(agora + prova.horas * 3600000).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`}.
      </p>
      {resolvida && <p className="termina-aqui"><Link href={`/resolucoes/${resolvida.id}`}>Fazer esta prova aqui no site</Link>, com as alternativas na tela e a correção no fim.</p>}
      <ul className="lembretes">
        <li>O link da prova oficial aparece junto do relógio.</li>
        <li>O relógio continua certo se você fechar a página, e dá para pausar.</li>
        <li>Se quiser, marque as respostas num cartão e corrija pelo gabarito no fim.</li>
      </ul>
      <Resultados carta={carta} titulo="Simulados feitos" />
      </>
    );

  const pausado = atual.resta != null;
  const resta = atual.encerrado ? 0 : pausado ? atual.resta : Math.max(0, Math.ceil((atual.fim - (agora || atual.fim)) / 1000));
  const acabou = atual.encerrado || (!pausado && agora > 0 && resta === 0);

  const base = carta === "ita" ? "" : `/${carta}`;
  const anotar = (acertos, total, mais) => {
    const antes = lerGuardado("resultados");
    const gasto = Number.isInteger(atual.gasto) ? Math.max(0, atual.gasto) : Math.round(prova.horas * 3600);
    gravar("resultados", [{ carta, vest: escolhido, ano: edicao.ano, prova: prova.nome, dia: Date.now(), gasto, acertos, total }, ...(Array.isArray(antes) ? antes : [])]);
    salvar({ ...atual, encerrado: true, anotado: `Anotado: ${acertos} de ${total}.`, ...mais });
  };
  const gabarito = cartao && typeof atual.gabarito === "string" && atual.gabarito.length === cartao.n ? atual.gabarito : null;
  // tudo menos o relógio: o cartão continua na pausa
  const { fim: _, resta: __, ...parado } = atual;

  return (
    <div className="simulado-ativo">
      <h2>{escolhido} {edicao.ano}, {prova.nome}</h2>
      <p className="relogio" role="timer">{acabou ? "Encerrado" : relogio(resta)}</p>
      <p>
        <a href={prova.arquivo ?? pagina} target="_blank" rel="noopener">{prova.arquivo ? "Abrir a prova em PDF" : `Abrir a página de provas: ${new URL(pagina).hostname.replace("www.", "")}`}</a>
        {!prova.arquivo && ` (procure a edição ${edicao.ano})`}
      </p>
      {acabou && (
        <ul>
          {!gabaritos.length && <li><a href={pagina} target="_blank" rel="noopener">Procurar o gabarito na página oficial</a></li>}
          {resolvida && <li><Link href={`/resolucoes/${resolvida.id}`}>Ver a resolução de cada questão</Link></li>}
          {gabaritos.map((g) => (
            <li key={g.arquivo}><a href={g.arquivo} target="_blank" rel="noopener">{g.nome}</a></li>
          ))}
        </ul>
      )}
      {acabou && (atual.anotado
        ? <p role="status"><strong>{atual.anotado}</strong> Está em <Link href={`${base}/aulas/progresso`}>Meu progresso</Link>.</p>
        : cartao
          ? (
            <>
              <Conferir cartao={cartao} oficial={resolvida?.gabarito.replaceAll("*", "X")} aoCorrigir={(g) => anotar(corrigir(cartao, [...g]).acertos, cartao.n, { gabarito: g })} />
              <details className="nota"><summary>Anotar só o total</summary><Anotar aoAnotar={anotar} /></details>
            </>
          )
          : <Anotar aoAnotar={anotar} />)}
      {acabou && gabarito && <Correcao cartao={cartao} gabarito={gabarito} origem={`${escolhido} ${edicao.ano}, ${prova.nome}`} base={base} />}
      <div className="acoes">
        {!acabou && (
          <>
            <button
              type="button"
              className="botao secundario"
              onClick={() => salvar(pausado
                ? { ...parado, fim: Date.now() + atual.resta * 1000 }
                : { ...parado, resta })}
            >
              {pausado ? "Continuar" : "Pausar"}
            </button>
            <button type="button" className="botao" onClick={() => salvar({ ...atual, encerrado: true, gasto: Math.round(prova.horas * 3600) - resta })}>
              Encerrar e ver o gabarito
            </button>
          </>
        )}
        {acabou && <LinkErros carta={carta} base={base} />}
        <button type="button" className="botao secundario" onClick={() => salvar(null)}>
          {acabou ? "Novo simulado" : "Desistir"}
        </button>
      </div>
      {!acabou && (cartao ? <Cartao cartao={cartao} marcar={marcar} /> : <AbrirCartao questoes={resolvida?.gabarito.length} aoAbrir={(c) => salvar({ ...atual, cartao: c })} />)}
    </div>
  );
}

function Anotar({ aoAnotar }) {
  const [acertos, setAcertos] = useState("");
  const [total, setTotal] = useState("");
  return (
    <form className="simulado anotar" onSubmit={(e) => {
      e.preventDefault();
      aoAnotar(Number(acertos), Number(total));
    }}>
      <label>Quantas você acertou<input type="number" required inputMode="numeric" min="0" max={total || 500} step="1" value={acertos} onChange={(e) => setAcertos(e.target.value)} /></label>
      <label>De quantas questões<input type="number" required inputMode="numeric" min="1" max="500" step="1" value={total} onChange={(e) => setTotal(e.target.value)} /></label>
      <button type="submit" className="botao">Anotar resultado</button>
    </form>
  );
}
