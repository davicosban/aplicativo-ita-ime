"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { areasBiologia } from "@/data/problemasbiologia";
import { areas, daCarta } from "@/data/problemas";
import { areasGeografia } from "@/data/problemasgeografia";
import { areasHistoria, areasHistoriaMilitares } from "@/data/problemashistoria";
import { areasMatematica } from "@/data/problemasmatematica";
import { areasQuimica } from "@/data/problemasquimica";
import { acertou, assuntos, contasValidas, lerResposta, melhor, quantas, resposta, rodada } from "@/data/contas";
import { provaDoDiagnostico, resultadoDoDiagnostico } from "@/data/bancos";
import { diagnosticosValidos } from "@/data/nivel";
import { desafioDe, desafiosValidos, seguidos } from "@/data/desafio";
import { nomes } from "@/data/nomes";
import { hojeIso, somar } from "@/data/plano";
import { areasIngles, areasPortugues } from "@/data/problemaslinguas";
import { AcheiErro } from "./AcheiErro";
import { Conta, Porque } from "./Conta";
import { Resultado, useDiagnostico } from "./Diagnostico";
import { gravar, lerGuardado, useGuardado } from "./guardado";

const vazio = {};
const vezes = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const porExtenso = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", { day: "numeric", month: "long" });
const minutos = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// o hífen digitado vira sinal de menos; nas alternativas, o texto fica como está
const comSinal = (q, dada) => (q.opcoes || !dada ? dada : dada.replace(/-/g, "−"));

const Marca = ({ certa }) => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    {certa ? <path d="m2 8.5 4 4 8-9" /> : <path d="m3.5 3.5 9 9m0-9-9 9" />}
  </svg>
);

const treinos = {
  contas: { lista: assuntos, prefixo: "", um: "Conta", varios: "contas" },
  fisica: { lista: areas, prefixo: "f-", um: "Problema", varios: "problemas" },
  matematica: { lista: areasMatematica, prefixo: "m-", um: "Problema", varios: "problemas" },
  quimica: { lista: areasQuimica, prefixo: "q-", um: "Problema", varios: "problemas" },
  portugues: { lista: areasPortugues, prefixo: "p-", um: "Frase", varios: "frases" },
  ingles: { lista: areasIngles, prefixo: "i-", um: "Frase", varios: "frases" },
  historia: { lista: areasHistoria, militares: areasHistoriaMilitares, prefixo: "h-", um: "Pergunta", varios: "perguntas" },
  geografia: { lista: areasGeografia, prefixo: "g-", um: "Problema", varios: "problemas" },
  desafio: { lista: [], prefixo: "", um: "Problema", varios: "problemas" },
  biologia: { lista: areasBiologia, prefixo: "b-", um: "Problema", varios: "problemas" },
  diagnostico: { lista: [], prefixo: "", um: "Questão", varios: "questões" },
};

const materias = [["Matemática", areasMatematica], ["Física", areas], ["Química", areasQuimica], ["Biologia", areasBiologia]];
const dias = 14;

// a abertura do desafio: os últimos dias e o botão de hoje
function Hoje({ carta, comBiologia, comecar }) {
  const guardado = useGuardado("desafio", vazio);
  const feitos = useMemo(() => desafiosValidos(guardado)[carta], [guardado, carta]);
  const [hoje, setHoje] = useState(null);
  // a página pode ficar aberta de um dia para o outro
  useEffect(() => {
    const ver = () => setHoje(hojeIso());
    ver();
    document.addEventListener("visibilitychange", ver);
    return () => document.removeEventListener("visibilitychange", ver);
  }, []);
  if (!hoje) return <p role="status" className="espera">Abrindo o desafio…</p>;
  const feito = feitos[hoje], n = seguidos(feitos, hoje);
  const ultimos = Array.from({ length: dias }, (_, i) => somar(hoje, i - dias + 1));
  return (
    <div className="desafio">
      <h2>{porExtenso(hoje)}</h2>
      <p>{feito ? `Feito: ${feito[0]} de ${quantas} em ${minutos(feito[1])}. O próximo sai à meia-noite.` : `Problemas de Matemática, Física${comBiologia ? ", Química e Biologia" : " e Química"}. São os mesmos para todo mundo hoje.`}</p>
      {Object.keys(feitos).length > 0 && (
        <>
          <p className="desafio-seguidos"><strong>{n}</strong> {n === 1 ? "dia seguido" : "dias seguidos"}</p>
          <ol className="desafio-dias" aria-label={`Acertos nos últimos ${dias} dias`}>
            {ultimos.map((d) => <li key={d} data-feito={feitos[d] ? "" : undefined}><small>{Number(d.slice(8))}</small><b>{feitos[d] ? feitos[d][0] : <><span aria-hidden="true">–</span><span className="oculto">não feito</span></>}</b></li>)}
          </ol>
        </>
      )}
      <button type="button" className={`botao${feito ? " secundario" : ""}`} onClick={() => comecar(hoje)}>{feito ? "Refazer sem valer" : "Começar o de hoje"}</button>
    </div>
  );
}

// a abertura do diagnóstico: o último resultado, se houver, e o botão
function Abertura({ comecar, ...resto }) {
  const d = useDiagnostico(resto.carta);
  return (
    <div className="desafio">
      {d ? (
        <>
          <h2>Resultado de {porExtenso(d.dia)}</h2>
          <Resultado d={d} {...resto} />
        </>
      ) : (
        <p>Responda sem consultar nada. Se não souber, toque em “Não sei”: o chute atrapalha o resultado. A explicação das que você errar aparece no fim.</p>
      )}
      <button type="button" className={`botao${d ? " secundario" : ""}`} onClick={comecar}>{d ? "Fazer de novo, com outras questões" : "Começar o diagnóstico"}</button>
    </div>
  );
}

const Resposta = ({ q, dada }) => (dada ? <>Você respondeu <Conta t={comSinal(q, dada)} /></> : "Você não soube responder");

function Mandar({ vez, carta }) {
  const [aviso, setAviso] = useState("");
  const mandar = async () => {
    const quadros = vez.respostas.map((r) => (r.certa ? "🟩" : "🟥")).join("");
    const texto = `Desafio do dia, ${porExtenso(vez.dia)}, ${nomes.find((c) => c.id === carta).nome}\n${quadros} ${vez.fim.acertos} de ${quantas} em ${minutos(vez.fim.tempo)}\n${location.origin}${location.pathname}`;
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) await navigator.share({ text: texto });
      else { await navigator.clipboard.writeText(texto); setAviso("Copiado: é só colar na conversa."); }
    } catch (e) {
      if (e.name !== "AbortError") setAviso("Não deu para copiar neste navegador.");
    }
  };
  return <><button type="button" className="botao secundario" onClick={mandar}>Mandar o resultado</button><span role="status">{aviso}</span></>;
}

export function Contas({ tipo = "contas", carta, base, materias: daCartaToda, treinos: treinosDaCarta }) {
  const diagnostico = tipo === "diagnostico";
  const { prefixo, um, varios } = treinos[tipo];
  const todas = treinos[tipo][carta] ?? treinos[tipo].lista; // a carta pode ter uma lista só dela
  const lista = useMemo(() => daCarta(todas, carta), [todas, carta]);
  const guardado = useGuardado("contas", vazio);
  const marcas = useMemo(() => contasValidas(guardado), [guardado]);
  const [id, setId] = useState("tudo");
  const [vez, setVez] = useState(null); // { id, perguntas, respostas, inicio, fim, recorde }
  const [texto, setTexto] = useState("");
  const [aviso, setAviso] = useState("");
  const [agora, setAgora] = useState(0);
  const campo = useRef(null);
  const titulo = useRef(null);
  const quadro = useRef(null);

  // o endereço pode trazer o assunto: #cinematica
  useEffect(() => {
    const h = location.hash.slice(1);
    if (lista.some((a) => a.id === h)) setId(h);
  }, [lista]);

  const correndo = vez && !vez.fim;
  useEffect(() => {
    if (!correndo) return;
    const t = setInterval(() => setAgora(Date.now()), 500);
    return () => clearInterval(t);
  }, [correndo]);

  const n = vez?.respostas.length ?? 0;
  const errada = vez?.errada; // resposta errada à vista: espera a pessoa seguir
  const passo = vez ? `${n}-${Boolean(errada)}-${Boolean(vez.fim)}` : "";
  useEffect(() => {
    if (passo) (campo.current ?? titulo.current)?.focus({ preventScroll: true });
  }, [passo]);
  useEffect(() => { // ao começar, a conta inteira fica à vista, abaixo do menu
    quadro.current?.scrollIntoView({ block: "nearest" });
  }, [vez?.inicio]);

  const comecar = (qual) => {
    const inicio = Date.now();
    setId(qual);
    setAgora(inicio);
    setTexto("");
    setAviso("");
    setVez({ id: qual, perguntas: rodada(qual, lista), respostas: [], inicio });
  };
  // cada carta recebe só as matérias que tem
  const comBiologia = carta === "fuvest" || carta === "enem";
  const comecarDesafio = (dia) => {
    const valem = materias.slice(0, comBiologia ? 4 : 3).map(([nome, l]) => ({ nome, areas: daCarta(l, carta) }));
    const inicio = Date.now();
    setAgora(inicio);
    setTexto("");
    setAviso("");
    setVez({ dia, id: "tudo", perguntas: desafioDe(valem, carta, dia), respostas: [], inicio });
  };
  const comecarDiagnostico = () => {
    const inicio = Date.now();
    setAgora(inicio);
    setTexto("");
    setAviso("");
    setVez({ diagnostico, id: "tudo", perguntas: provaDoDiagnostico(daCartaToda, carta), respostas: [], inicio });
  };
  // só as erradas, em outra ordem; não vale marca
  const refazer = (erradas) => {
    const inicio = Date.now();
    setAgora(inicio);
    setTexto("");
    setAviso("");
    setVez({ ...vez, refeita: true, diagnostico: false, perguntas: erradas.map((r) => [Math.random(), r.q]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), respostas: [], inicio, fim: null });
  };
  const seguir = (v) => {
    setTexto("");
    if (v.respostas.length < v.perguntas.length) return setVez({ ...v, errada: null });
    const marca = { acertos: v.respostas.filter((r) => r.certa).length, tempo: Math.max(1, Math.round((Date.now() - v.inicio) / 1000)) };
    if (v.refeita) return setVez({ ...v, errada: null, fim: marca });
    if (v.dia) {
      const feitos = desafiosValidos(lerGuardado("desafio"));
      const valeu = !feitos[carta][v.dia]; // só a primeira vez do dia conta
      if (valeu) {
        feitos[carta] = { ...feitos[carta], [v.dia]: [marca.acertos, marca.tempo] };
        gravar("desafio", feitos);
      }
      return setVez({ ...v, errada: null, fim: marca, seguidos: valeu && seguidos(feitos[carta], v.dia) });
    }
    if (v.diagnostico) {
      const novo = resultadoDoDiagnostico(daCartaToda, v.respostas.map((r, i) => ({ q: v.perguntas[i], certa: r.certa })), hojeIso());
      gravar("diagnostico", { ...diagnosticosValidos(lerGuardado("diagnostico")), [carta]: novo });
      return setVez({ ...v, fim: marca, resultado: novo });
    }
    const antes = contasValidas(lerGuardado("contas"));
    const recorde = marca.acertos > 0 && melhor(antes[prefixo + v.id], marca) === marca;
    if (recorde) gravar("contas", { ...antes, [prefixo + v.id]: marca });
    setVez({ ...v, errada: null, fim: marca, recorde: recorde && (antes[prefixo + v.id] ? "melhor" : "primeira") });
  };
  // dada vazia: a pessoa tocou em “Não sei”
  const responder = (dada) => {
    const q = vez.perguntas[n];
    if (dada !== null && !q.opcoes && lerResposta(dada) === null) {
      setAviso(`Escreva ${q.u ? "só o número, sem a unidade" : "um número"}, como 12, −3, 0,75 ou 3/4.`);
      return campo.current?.focus();
    }
    const certa = dada !== null && acertou(q, dada);
    const v = { ...vez, respostas: [...vez.respostas, { dada, certa }] };
    setAviso(certa && !vez.diagnostico ? "Certa." : "");
    if (certa || vez.diagnostico) seguir(v); // no diagnóstico, a explicação fica para o fim
    else setVez({ ...v, errada: { q, dada } });
  };

  if (!vez && tipo === "desafio") return <Hoje carta={carta} comBiologia={comBiologia} comecar={comecarDesafio} />;
  if (!vez && diagnostico) return <Abertura {...{ carta, base }} materias={daCartaToda} treinos={treinosDaCarta} comecar={comecarDiagnostico} />;
  if (!vez)
    return (
      <form className="contas-inicio" onSubmit={(e) => { e.preventDefault(); comecar(id); }}>
        <fieldset className="contas-assuntos">
          <legend>O que treinar</legend>
          {[{ id: "tudo", nome: "Tudo misturado" }, ...lista].map((a) => (
            <label key={a.id}>
              <input type="radio" name="assunto" value={a.id} checked={id === a.id} onChange={() => setId(a.id)} />
              <span>{a.nome}</span>
              {marcas[prefixo + a.id] && <small>{marcas[prefixo + a.id].acertos} de {quantas} em {minutos(marcas[prefixo + a.id].tempo)}</small>}
            </label>
          ))}
        </fieldset>
        <button type="submit" className="botao">Começar {quantas} {varios}</button>
      </form>
    );

  if (vez.fim) {
    const erradas = vez.respostas.map((r, i) => ({ ...r, q: vez.perguntas[i] })).filter((r) => !r.certa);
    return (
      <div className="contas-fim">
        <h2 ref={titulo} tabIndex={-1}>{vez.fim.acertos} de {vez.perguntas.length} em {minutos(vez.fim.tempo)}</h2>
        {vez.resultado && !vez.refeita ? <Resultado d={vez.resultado} materias={daCartaToda} treinos={treinosDaCarta} {...{ carta, base }} /> : <p>{vez.refeita ? (erradas.length ? `Ainda ${erradas.length === 1 ? "falta 1" : `faltam ${erradas.length}`}. Leia a explicação e tente de novo.` : "Agora você acertou todas as que tinha errado.") : vez.dia ? (vez.seguidos ? `${vezes(vez.seguidos, "dia seguido", "dias seguidos")}. O próximo desafio sai à meia-noite.` : "O de hoje já estava feito: vale a primeira vez.") : vez.recorde ? (vez.recorde === "melhor" ? "É a sua melhor marca neste assunto." : "Primeira marca anotada neste assunto.") : marcas[prefixo + vez.id] ? `Sua melhor marca: ${marcas[prefixo + vez.id].acertos} de ${quantas} em ${minutos(marcas[prefixo + vez.id].tempo)}.` : "Refaça as que errou e tente de novo."}</p>}
        {erradas.length > 0 && (
          <>
            <h3>Para rever</h3>
            <ul className="contas-erradas">
              {erradas.map((r) => <li key={r.q.p} data-texto={r.q.regra ? "" : undefined}><span><Conta t={r.q.p} /></span><b><Conta t={resposta(r.q)} /> {r.q.u && <Conta t={r.q.u} />}</b><Porque q={r.q} /><small><Resposta q={r.q} dada={r.dada} /></small></li>)}
            </ul>
          </>
        )}
        <div className="acoes">
          {erradas.length > 0 && <button type="button" className="botao" onClick={() => refazer(erradas)}>{erradas.length === 1 ? "Refazer a que errei" : `Refazer as ${erradas.length} que errei`}</button>}
          {diagnostico ? <button type="button" className="botao secundario" onClick={() => setVez(null)}>Voltar ao resultado</button> : vez.dia ? (
            <>
              {!vez.refeita && <Mandar vez={vez} carta={carta} />}
              <button type="button" className="botao secundario" onClick={() => setVez(null)}>Ver os últimos dias</button>
            </>
          ) : (
            <>
              <button type="button" className={`botao${erradas.length ? " secundario" : ""}`} onClick={() => comecar(vez.id)}>Mais {quantas}</button>
              <button type="button" className="botao secundario" onClick={() => setVez(null)}>Trocar de assunto</button>
            </>
          )}
          {erradas.length > 0 && <AcheiErro className="visto" sobre={diagnostico ? "uma questão do diagnóstico" : "uma questão do treino"} linhas={["Questões que apareceram para rever:", ...erradas.slice(0, 5).map((r) => `- ${r.q.p} (resposta do site: ${resposta(r.q)})`)]} />}
        </div>
      </div>
    );
  }

  const q = errada ? errada.q : vez.perguntas[n];
  const lingua = tipo === "ingles" || q.chave?.startsWith("i-") ? "en" : undefined;
  const [conta, pergunta] = q.como || q.regra ? [q.p] : q.p.split(/\. (?=Quanto|Qual)/);
  return (
    <div className="contas-vez" ref={quadro}>
      <div className="contas-andamento">
        <p>{um} {errada ? n : n + 1} de {vez.perguntas.length}{q.materia && `, ${q.materia}`}</p>
        <p role="timer">{minutos(Math.max(0, Math.floor((agora - vez.inicio) / 1000)))}</p>
        <ol aria-hidden="true" style={vez.perguntas.length > 10 ? { gridTemplateColumns: `repeat(${Math.ceil(vez.perguntas.length / 2)}, 1fr)` } : undefined}>
          {vez.perguntas.map((x, i) => <li key={x.p} data-certa={vez.respostas[i]?.certa}>{vez.respostas[i] && <Marca certa={vez.respostas[i].certa} />}</li>)}
        </ol>
      </div>
      <p className="conta" data-frase={q.regra ? "curta" : q.como ? "" : undefined} id="conta-da-vez" lang={lingua} ref={titulo} tabIndex={-1}><Conta t={conta} /></p>
      {errada ? (
        <div className="conta-errada">
          <p role="status"><Resposta q={q} dada={errada.dada} />. O certo é <strong><Conta t={resposta(q)} />{q.u && <> <Conta t={q.u} /></>}</strong></p>
          <Porque q={q} />
          <button type="button" className="botao" ref={campo} onClick={() => seguir(vez)}>{n < vez.perguntas.length ? "Próxima" : "Ver o resultado"}</button>
        </div>
      ) : q.opcoes ? (
        <div className="conta-opcoes" data-texto={q.regra ? (q.opcoes.some((o) => o.length > 12) ? "longo" : "") : undefined} lang={lingua} role="group" aria-labelledby="conta-da-vez">
          {q.opcoes.map((o) => <button key={o} type="button" onClick={() => responder(o)}><Conta t={o} /></button>)}
        </div>
      ) : (
        <form className="conta-resposta" onSubmit={(e) => { e.preventDefault(); responder(texto); }}>
          <label htmlFor="resposta-da-conta">{pergunta ?? "Resposta"}{q.u && <>, em <Conta t={q.u} /></>}</label>
          <input id="resposta-da-conta" ref={campo} value={texto} onChange={(e) => setTexto(e.target.value)} aria-describedby="conta-da-vez" autoComplete="off" autoCapitalize="off" spellCheck="false" maxLength={20} enterKeyHint="go" inputMode={q.r[1] === 1 && q.r[0] >= 0 ? "decimal" : "text"} />
          <button type="submit" className="botao">Responder</button>
        </form>
      )}
      <p className="conta-aviso" role="status">{aviso}</p>
      <p className="conta-saidas">
        {vez.diagnostico && <button type="button" className="visto" onClick={() => responder(null)}>Não sei</button>}
        <button type="button" className="visto" onClick={() => setVez(null)}>Sair</button>
        {!vez.diagnostico && <AcheiErro className="visto" sobre={q.materia ? `uma questão de ${q.materia}` : "uma questão do treino"} linhas={[`Questão: ${q.p}`, ...(errada ? [`Resposta do site: ${resposta(q)}${q.u ? ` ${q.u}` : ""}`, `Minha resposta: ${errada.dada}`] : [])]} />}
      </p>
    </div>
  );
}
