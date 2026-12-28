"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { placar, provasResolvidas, respostasValidas } from "@/data/provasresolvidas";
import { gravar, lerGuardado, useGuardado } from "./guardado";
import { ComecarProva, Desistir, rascunhar, useFazendo } from "./ModoProva";

const vazio = {};
const letras = ["A", "B", "C", "D", "E"];
export function useRespostas() {
  const guardadas = useGuardado("provas", vazio);
  return useMemo(() => respostasValidas(guardadas), [guardadas]);
}
// lê na hora de gravar, para não perder o que outra aba marcou
const marcar = (prova, n, letra) => {
  const tudo = respostasValidas(lerGuardado("provas"));
  const r = { ...tudo[prova] };
  if (letra) r[n] = letra;
  else delete r[n];
  gravar("provas", { ...tudo, [prova]: r });
};

// questão aberta pelo "Refazer" da lista de erradas: a resposta antiga fica escondida até a pessoa responder de novo
let refazendo = null;

// As alternativas chegam prontas do servidor (têm fórmulas); aqui só se escolhe e confere.
export function Alternativas({ prova, n, letra, longas, caderno, solta, children }) {
  const andando = useFazendo(prova);
  const guardada = useRespostas()[prova]?.[n];
  const [denovo, setDenovo] = useState(() => refazendo === `${prova}-${n}`);
  const dada = denovo ? undefined : guardada;
  const [escolha, setEscolha] = useState(null);
  const recado = useRef(null);
  const classe = `alternativas${longas ? " longas" : ""}`;
  if (!letra) return <ol className={classe}>{children.map((c, i) => <li key={i}><b>({letras[i]})</b>{c}</li>)}</ol>;
  // com a prova em andamento, a letra só fica marcada: a correção vem no fim
  if (andando && !solta) return (
    <div className="responder" data-r={andando.r[n] ? "marcada" : undefined}>
      <ol className={classe}>{children.map((c, i) => <li key={letras[i]}><button type="button" aria-pressed={andando.r[n] === letras[i]} disabled={andando.resta != null} onClick={() => rascunhar(n, letras[i])}><b>({letras[i]})</b>{c}</button></li>)}</ol>
    </div>
  );
  const certo = dada === letra;
  // o botão tocado some: o foco vai para o recado
  return (
    <div className="responder" data-r={dada ? (certo ? "certa" : "errada") : undefined}>
      <ol className={classe}>
        {children.map((c, i) => {
          const l = letras[i];
          return (
            <li key={l}>
              <button type="button" aria-pressed={(dada ?? escolha) === l} disabled={!!dada} data-certa={(dada && l === letra) || undefined} data-errada={(dada === l && !certo) || undefined} onClick={() => setEscolha(escolha === l ? null : l)}>
                <b>({l})</b>{c}
              </button>
            </li>
          );
        })}
      </ol>
      <div className="conferir" role="status" tabIndex={-1} ref={recado}>
        {dada && <p><strong>{certo ? "Você acertou." : `Você marcou ${dada}. A certa é ${letra}.`}</strong></p>}
      </div>
      {(dada || escolha) && <p className="acoes">
        {!dada && <button type="button" className="botao" onClick={() => { marcar(prova, n, escolha); setDenovo(false); refazendo = null; recado.current.focus(); }}>Conferir a {escolha}</button>}
        {dada && !certo && <Link href={caderno} className="visto">Anotar no caderno de erros</Link>}
        {dada && <button type="button" className="visto" onClick={() => { marcar(prova, n); setEscolha(null); recado.current.focus(); }}>Refazer</button>}
      </p>}
    </div>
  );
}

// quantas a pessoa já acertou de um assunto. questoes: [prova, [números]]
export function AcertosDoAssunto({ questoes }) {
  const tudo = useRespostas();
  let feitas = 0, acertos = 0;
  for (const [id, numeros] of questoes) {
    const { gabarito } = provasResolvidas.find((p) => p.id === id);
    for (const n of numeros) {
      const dada = tudo[id]?.[n];
      if (!dada || gabarito[n - 1] === "*") continue;
      feitas++;
      acertos += dada === gabarito[n - 1];
    }
  }
  return feitas > 0 && <b>você acertou {acertos} de {feitas}</b>;
}

// leva a uma questão da matéria que a pessoa ainda não respondeu, em qualquer das provas
export function Sortear({ materia, nome }) {
  const router = useRouter();
  const tudo = useRespostas();
  const faltam = provasResolvidas.flatMap(({ id, gabarito, partes }) => partes.filter(([slug]) => slug === materia)
    .flatMap(([, , de, ate]) => Array.from({ length: ate - de + 1 }, (_, i) => de + i))
    .filter((n) => gabarito[n - 1] !== "*" && !tudo[id]?.[n]).map((n) => `/resolucoes/${id}#q${n}`));
  if (!faltam.length) return <p className="sortear">Você já respondeu todas as questões de {nome} que estão aqui.</p>;
  return <p className="sortear"><button type="button" className="botao secundario" onClick={() => router.push(faltam[Math.floor(Math.random() * faltam.length)])}>Sortear uma questão de {nome}</button></p>;
}

// O índice das questões, que também é o placar. topicos: por questão, [matéria, slug, título].
export function Numeros({ prova, topicos, horas, nome }) {
  const andando = useFazendo(prova);
  const p = provasResolvidas.find((x) => x.id === prova);
  const r = useRespostas()[prova] ?? vazio;
  const [soErradas, setSoErradas] = useState(false);
  const geral = placar(p, r);
  const erradas = geral.feitas - geral.acertos;
  const filtrando = !andando && soErradas && erradas > 0;
  const rever = new Map();
  topicos.forEach(([materia, slug, titulo], i) => {
    const certa = p.gabarito[i], dada = r[i + 1];
    if (!dada || certa === "*" || dada === certa) return;
    const href = `/aulas/${materia}/${slug}`;
    rever.set(href, { titulo, vezes: (rever.get(href)?.vezes ?? 0) + 1 });
  });
  return (
    <div className="placar" id="placar" tabIndex={-1} data-so-erradas={filtrando || undefined}>
      <p role="status">{andando ? <><strong>Prova em andamento.</strong> As respostas e as resoluções aparecem quando você encerrar. Se fechar a página, o relógio continua e o que marcou fica guardado.</> : geral.feitas ? <><strong>{geral.acertos === 1 ? "1 acerto" : `${geral.acertos} acertos`}</strong> em {geral.feitas === 1 ? "1 questão respondida" : `${geral.feitas} questões respondidas`}.</> : "Toque numa alternativa para conferir e ver a sua nota aqui. As respostas ficam só neste aparelho."}</p>
      {!andando && <ComecarProva prova={prova} horas={horas} nome={nome} feitas={geral.feitas} />}
      <nav className="numeros" aria-label="Questões">
        {p.partes.map(([slug, nome, de, ate]) => {
          const { feitas, acertos } = placar(p, r, de, ate);
          return (
            <div key={slug}>
              <p><a className="nome" href={`#${slug}`}>{nome}</a>{!andando && feitas > 0 && <span>{acertos} de {feitas}</span>}</p>
              <ul>{Array.from({ length: ate - de + 1 }, (_, i) => {
                const n = de + i, certa = p.gabarito[n - 1], dada = certa !== "*" && (andando ? andando.r : r)[n], estado = dada && (andando ? "marcada" : dada === certa ? "certa" : "errada");
                return <li key={n}><a href={`#q${n}`} data-r={estado || undefined} aria-label={`Questão ${n}${estado ? `, ${estado}` : ""}`}>{n}</a></li>;
              })}</ul>
            </div>
          );
        })}
      </nav>
      {!andando && rever.size > 0 && <div className="rever">
        <h2>Para rever</h2>
        <ul>{[...rever].sort((a, b) => b[1].vezes - a[1].vezes).map(([href, { titulo, vezes }]) => <li key={href}><Link href={href} prefetch={false}>{titulo}</Link><span>{vezes === 1 ? "1 erro" : `${vezes} erros`}</span></li>)}</ul>
      </div>}
      {andando && <p className="acoes"><Desistir /></p>}
      {!andando && geral.feitas > 0 && <p className="acoes">
        {erradas > 0 && <button type="button" className="botao secundario" aria-pressed={filtrando} onClick={() => setSoErradas(!filtrando)}>{filtrando ? "Mostrar todas" : `Ver só as que errei (${erradas})`}</button>}
        <button type="button" className="botao secundario" onClick={() => { if (confirm("Apagar as suas respostas desta prova?")) { gravar("provas", { ...respostasValidas(lerGuardado("provas")), [prova]: {} }); setSoErradas(false); } }}>Recomeçar</button>
      </p>}
    </div>
  );
}

// os assuntos com mais erros, somando todas as provas do site
export function AssuntosFracos({ provas, titulos }) {
  const tudo = useRespostas();
  const contas = new Map();
  for (const { id, gabarito } of provasResolvidas)
    for (const [n, letra] of Object.entries(tudo[id] ?? vazio)) {
      const certa = gabarito[n - 1], assunto = provas[id][n - 1];
      if (certa === "*") continue;
      const c = contas.get(assunto) ?? { erros: 0, feitas: 0 };
      contas.set(assunto, { erros: c.erros + (letra !== certa), feitas: c.feitas + 1 });
    }
  const lista = [...contas].filter(([, c]) => c.erros).sort((a, b) => b[1].erros - a[1].erros || b[1].erros / b[1].feitas - a[1].erros / a[1].feitas).slice(0, 6);
  if (!lista.length) return null;
  return (
    <section className="rever" aria-labelledby="t-rever">
      <h2 id="t-rever">Para rever primeiro</h2>
      <p>Os assuntos em que você mais errou, somando as provas resolvidas. Toque num deles para ver as questões, ou <Link href="/resolucoes/erradas" className="na-frase">refaça só as que errou</Link>.</p>
      <ul>{lista.map(([assunto, { erros, feitas }]) => <li key={assunto}><div><Link href={`/resolucoes/por-assunto/${assunto}`} prefetch={false}>{titulos[assunto][0]}</Link> <small>{titulos[assunto][1]}</small></div><span>errou {erros} de {feitas}</span></li>)}</ul>
    </section>
  );
}

// no Meu progresso: só as provas em que a pessoa respondeu algo
export function ProvasFeitas({ vazio: nada }) {
  const tudo = useRespostas();
  const feitas = provasResolvidas.filter((p) => tudo[p.id]);
  if (!feitas.length) return nada;
  return (
    <dl className="marcas">
      {feitas.map((p) => (
        <div key={p.id}>
          <dt><Link href={`/resolucoes/${p.id}`}>{p.nome}</Link></dt>
          <dd><ul>{p.partes.map(([slug, nome, de, ate]) => ({ slug, nome, total: ate - de + 1, ...placar(p, tudo[p.id], de, ate) })).filter((x) => x.feitas).map((x) => <li key={x.slug}><span>{x.nome}</span><b>{x.acertos} de {x.feitas}</b></li>)}</ul></dd>
        </div>
      ))}
    </dl>
  );
}

// A lista das provas inteiras. A tira tem um quadrinho por questão: cheio quando a pessoa acertou, vermelho quando errou.
export function ListaProvas({ vest }) {
  const andando = useFazendo();
  const tudo = useRespostas();
  return (
    <ul className="lista-provas">
      {provasResolvidas.filter((p) => p.vest === vest).map((p) => {
        const r = tudo[p.id] ?? vazio, { feitas, acertos } = placar(p, r);
        return (
          <li key={p.id}>
            <Link href={`/resolucoes/${p.id}`} prefetch={false}>
              <strong>{p.nome.split(",")[0]}</strong>
              <span>{andando?.id === p.id ? "Em andamento" : feitas ? `${acertos === 1 ? "1 acerto" : `${acertos} acertos`} em ${feitas} de ${p.gabarito.length}` : `${p.gabarito.length} questões`}</span>
              <span className="tira" aria-hidden="true">
                {p.partes.map(([slug, , de, ate]) => <span key={slug} style={{ flexGrow: ate - de + 1 }}>{Array.from({ length: ate - de + 1 }, (_, i) => {
                  const certa = p.gabarito[de + i - 1], dada = certa !== "*" && r[de + i];
                  return <i key={i} data-r={dada ? (dada === certa ? "certa" : "errada") : undefined} />;
                })}</span>)}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

const listaErradas = (tudo) => provasResolvidas.flatMap((p) => p.partes.flatMap(([materia, , de, ate]) => Object.entries(tudo[p.id] ?? vazio)
  .map(([n, letra]) => ({ prova: p.id, n: +n, letra, materia, certa: p.gabarito[n - 1] }))
  .filter((q) => q.n >= de && q.n <= ate && q.certa !== "*" && q.letra !== q.certa)));

export const TotalErradas = () => String(listaErradas(useRespostas()).length);

// Todas as questões erradas, por matéria. provas: [{ id, nome, assuntos }], com o assunto de cada questão em ordem.
export function Erradas({ provas, materias }) {
  const router = useRouter();
  const lista = listaErradas(useRespostas());
  const refazer = ({ prova, n }) => { refazendo = `${prova}-${n}`; router.push(`/resolucoes/${prova}#q${n}`); };
  if (!lista.length) return (
    <div className="sem-erradas">
      <p>Nenhuma questão errada por enquanto. Responda uma prova ou um assunto, e o que você errar aparece aqui.</p>
      <p className="acoes"><Link href={`/resolucoes/${provas[0].id}`} className="botao">Responder o {provas[0].nome}</Link><Link href="/resolucoes/por-assunto" className="botao secundario">Escolher um assunto</Link></p>
    </div>
  );
  return (
    <>
      <p className="acoes"><button type="button" className="botao" onClick={() => refazer(lista[Math.floor(Math.random() * lista.length)])}>{lista.length === 1 ? "Refazer a questão" : "Sortear uma para refazer"}</button></p>
      {materias.map(([slug, nome]) => {
        const suas = lista.filter((q) => q.materia === slug);
        if (!suas.length) return null;
        return (
          <section key={slug} className="rever erradas" aria-labelledby={`e-${slug}`}>
            <h2 id={`e-${slug}`}>{nome} <small>{suas.length === 1 ? "1 questão" : `${suas.length} questões`}</small></h2>
            <ul>{suas.map((q) => {
              const p = provas.find((x) => x.id === q.prova);
              return (
                <li key={`${q.prova}-${q.n}`}>
                  <div><strong>{p.assuntos[q.n - 1]}</strong> <small>{p.nome}, questão{"\u00a0"}{q.n}</small> <small>Você marcou {q.letra}</small></div>
                  <button type="button" className="visto" onClick={() => refazer(q)}>Refazer<span className="oculto"> a questão {q.n} do {p.nome}</span></button>
                </li>
              );
            })}</ul>
          </section>
        );
      })}
    </>
  );
}

// O placar de um assunto, que junta questões de várias provas. questoes: [prova, nome, [números]]
const quantas = (n) => (n === 1 ? "1 questão" : `${n} questões`);
export function PlacarAssunto({ questoes }) {
  const tudo = useRespostas();
  const [soErradas, setSoErradas] = useState(false);
  const linhas = questoes.map(([id, nome, numeros]) => {
    const { gabarito } = provasResolvidas.find((p) => p.id === id);
    return { id, nome, lista: numeros.map((n) => {
      const certa = gabarito[n - 1], dada = certa !== "*" && tudo[id]?.[n];
      return { n, estado: dada ? (dada === certa ? "certa" : "errada") : undefined };
    }) };
  });
  const todas = linhas.flatMap((l) => l.lista);
  const conta = (e) => todas.filter((q) => q.estado === e).length;
  const certas = conta("certa"), erradas = conta("errada"), feitas = certas + erradas;
  const filtrando = soErradas && erradas > 0;
  return (
    <div className="placar" data-so-erradas={filtrando || undefined}>
      <p role="status">{feitas ? <><strong>{certas === 1 ? "1 acerto" : `${certas} acertos`}</strong> em {feitas === 1 ? "1 questão respondida" : `${feitas} questões respondidas`}, de {todas.length}.</> : "Toque numa alternativa para conferir. O que você responder aqui também conta na prova inteira."}</p>
      <nav aria-label="Questões">
        {/* com muitas questões, um atalho por prova no lugar de um por questão */}
        <ul className="por-prova">
          {todas.length > 24 ? linhas.map(({ id, nome, lista }) => {
            const marcadas = lista.filter((q) => q.estado);
            return <li key={id}><a className="ir-prova" href={`#${id}-q${lista[0].n}`}>{nome}<small>{marcadas.length ? `${marcadas.filter((q) => q.estado === "certa").length} de ${marcadas.length}` : quantas(lista.length)}</small></a></li>;
          }) : linhas.map(({ id, nome, lista }) => <li key={id}><span>{nome}</span><div className="numeros-soltos">{lista.map(({ n, estado }) => <a key={n} href={`#${id}-q${n}`} data-r={estado} aria-label={`${nome}, questão ${n}${estado ? `, ${estado}` : ""}`}>{n}</a>)}</div></li>)}
        </ul>
      </nav>
      {erradas > 0 && <p className="acoes"><button type="button" className="botao secundario" aria-pressed={filtrando} onClick={() => setSoErradas(!filtrando)}>{filtrando ? "Mostrar todas" : `Ver só as que errei (${erradas})`}</button></p>}
    </div>
  );
}
