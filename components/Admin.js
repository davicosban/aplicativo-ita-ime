"use client";
import { useEffect, useMemo, useState } from "react";
import { aplicar, chavesDe, conferir, idValido, listaValida, textosInicio } from "@/data/regras";
import { BotaoTema } from "./BotaoTema";
import { criarChave, entrar, publicar } from "./github";

// link de vídeo ou de playlist; um vídeo aberto dentro de uma playlist conta como vídeo
const lerLink = (texto) => {
  const t = texto.trim();
  if (idValido(t)) return { id: t };
  if (listaValida(t)) return { id: t, lista: true };
  try {
    const u = new URL(t);
    if (!/^((www|m)\.)?youtube\.com$|^youtu\.be$/.test(u.hostname)) return null;
    const id = u.searchParams.get("v") ?? u.pathname.split("/").filter(Boolean).pop();
    if (u.pathname !== "/playlist" && idValido(id)) return { id };
    const lista = u.searchParams.get("list");
    return listaValida(lista) ? { id: lista, lista: true } : null;
  } catch {
    return null;
  }
};

async function dadosDoYoutube({ id, lista }) {
  const url = `https://www.youtube.com/${lista ? "playlist?list=" : "watch?v="}${id}`;
  const r = await fetch(`https://www.youtube.com/oembed?${new URLSearchParams({ format: "json", url })}`, { credentials: "omit" })
    .catch(() => { throw new Error("Sem conexão com o YouTube. Tente de novo."); });
  if (r.status === 401 || r.status === 403) throw new Error(lista ? "Esta playlist é privada." : "O dono deste vídeo não deixa ele tocar em outros sites.");
  if (!r.ok) throw new Error(`O YouTube não achou ${lista ? "esta playlist" : "este vídeo"}. Pode ser privado ou ter sido apagado.`);
  const { title, author_name, thumbnail_url } = await r.json();
  const capa = lista && thumbnail_url?.match(/\/vi\/([\w-]{11})\//)?.[1];
  return { nome: title.slice(0, 200), canal: author_name.slice(0, 100), ...(capa && { capa }) };
}

// tira do arquivo o que voltou a ser igual ao original
function limpar(m) {
  const novas = m.novas ?? [], fora = m.fora ?? [], grau = m.grau ?? {};
  const r = { ...(novas.length && { novas }), ...(fora.length && { fora }), ...(Object.keys(grau).length && { grau }) };
  return Object.keys(r).length ? r : undefined;
}

export function Admin() {
  const [sessao, setSessao] = useState(null);
  return (
    <>
      <header className="topo">
        <span className="marca"><span>Área <b>do autor</b></span></span>
        <div className="ferramentas">
          {/* link comum, de propósito: sair daqui recarrega a página e apaga a chave da memória */}
          <a href={`${process.env.NEXT_PUBLIC_BASE}/`} className="botao secundario">{sessao ? "Sair" : "Ir para o site"}</a>
          <BotaoTema />
        </div>
      </header>
      <main id="conteudo" className="pagina admin">
        {sessao ? <Painel sessao={sessao} /> : <Entrada aoEntrar={setSessao} />}
      </main>
    </>
  );
}

function Entrada({ aoEntrar }) {
  const [erro, setErro] = useState("");
  const [indo, setIndo] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    // dentro da página de outra pessoa, não aceita chave
    if (window.top !== window.self) return setErro("Abra esta página direto no navegador.");
    const chave = new FormData(e.currentTarget).get("chave").trim();
    setIndo(true);
    setErro("");
    try {
      const [dados, acervo] = await Promise.all([
        entrar(chave),
        fetch(`${process.env.NEXT_PUBLIC_BASE}/admin/acervo.json`, { cache: "no-store" }).then((r) => r.json()),
      ]);
      aoEntrar({ chave, acervo, ...dados });
    } catch (x) {
      setErro(x.message);
      setIndo(false);
    }
  }

  return (
    <>
      <h1>Entrar</h1>
      <p>Só o autor do site entra aqui. Quem confere a chave é o GitHub.</p>
      <form className="campos" onSubmit={enviar}>
        {/* o nome da conta é para o gerenciador de senhas do navegador guardar a chave no lugar certo */}
        <input type="text" name="conta" autoComplete="username" value="davicosban" readOnly hidden />
        <label>
          Chave do GitHub
          <input type="password" name="chave" autoComplete="current-password" required spellCheck="false" />
        </label>
        <button type="submit" className="botao" disabled={indo}>{indo ? "Conferindo…" : "Entrar"}</button>
      </form>
      <p role="alert" className="erro">{erro}</p>
      <h2>Ainda não tem a chave?</h2>
      <ol className="passos">
        <li><a href={criarChave} target="_blank" rel="noopener noreferrer">Abra a página de chaves do GitHub</a>.</li>
        <li>Em “Repository access”, marque “Only select repositories” e escolha <b>aplicativo-ita-ime</b>.</li>
        <li>Em “Permissions”, deixe só “Contents” com “Read and write”.</li>
        <li>Crie a chave, copie e cole aqui. O navegador pode guardar para você, como uma senha.</li>
      </ol>
      <p>Não mande a chave para ninguém. O site não guarda a chave: ao fechar ou recarregar a página, ela some.</p>
    </>
  );
}

function Painel({ sessao }) {
  const { chave, acervo } = sessao;
  const [salvo, setSalvo] = useState({ sha: sessao.sha, mudancas: sessao.mudancas });
  const [atual, setAtual] = useState(sessao.mudancas);
  const [onde, setOnde] = useState({ carta: 0, materia: 0, topico: 0 });
  const [aviso, setAviso] = useState(null);
  const [indo, setIndo] = useState(false);

  const chaves = useMemo(() => chavesDe(acervo), [acervo]);
  const mudou = JSON.stringify(atual) !== JSON.stringify(salvo.mudancas);

  useEffect(() => {
    if (!mudou) return;
    const segurar = (e) => e.preventDefault();
    addEventListener("beforeunload", segurar);
    return () => removeEventListener("beforeunload", segurar);
  }, [mudou]);

  const carta = acervo[onde.carta], materia = carta.materias[onde.materia];
  // depois dos tópicos vêm os aulões da matéria
  const topico = materia.topicos[onde.topico];
  const lugar = topico?.titulo ?? (materia.slug === "geral" ? "Aulões de várias matérias" : `Aulões de ${materia.nome}`);
  const base = `${carta.id}/${materia.slug}/${topico?.slug ?? "auloes"}`;
  const editar = (id, parte) => {
    setAviso(null);
    setAtual((a) => {
      const { [id]: antes = {}, ...outras } = a.aulas;
      const novo = limpar({ ...antes, ...parte(antes) });
      return { ...a, aulas: novo ? { ...outras, [id]: novo } : outras };
    });
  };

  async function enviar() {
    const erros = conferir(atual, chaves);
    if (erros.length) return setAviso({ erro: true, texto: `Não dá para publicar: ${erros.join("; ")}.` });
    setIndo(true);
    try {
      const sha = await publicar(chave, atual, salvo.sha);
      setSalvo({ sha, mudancas: atual });
      setAviso({ texto: "Publicado. O site mostra a mudança em 1 a 2 minutos." });
    } catch (x) {
      setAviso({ erro: true, texto: x.message });
    }
    setIndo(false);
  }

  const listas = [
    { chave: base, originais: topico?.videos ?? materia.auloes, nome: (n) => (n === 1 ? "aula" : "aulas") },
    ...(topico ? [{ chave: `${base}/playlists`, originais: topico.playlists, nome: (n) => (n === 1 ? "playlist" : "playlists"), lista: true }] : []),
  ];
  const daLista = (lista) => listas.find((l) => !!l.lista === !!lista);

  return (
    <>
      <h1>Mudar o site</h1>
      <p>Nada muda no site até você apertar “Publicar”.</p>

      <section aria-labelledby="t-aulas">
        <h2 id="t-aulas">Aulas</h2>
        <div className="campos">
          <Escolha nome="Carta" valor={onde.carta} opcoes={acervo.map((c) => c.nome)} mudar={(n) => setOnde({ carta: n, materia: 0, topico: 0 })} />
          <Escolha nome="Matéria" valor={onde.materia} opcoes={carta.materias.map((x) => x.nome)} mudar={(n) => setOnde({ ...onde, materia: n, topico: 0 })} />
          <Escolha nome="Tópico" valor={onde.topico} opcoes={[...materia.topicos.map((t) => t.titulo), "Aulões (2 horas ou mais)"]} mudar={(n) => setOnde({ ...onde, topico: n })} />
        </div>

        <NovaAula
          key={base}
          graus={carta.graus}
          soVideo={!topico}
          existe={({ id, lista }) => aplicar(daLista(lista).originais, atual.aulas[daLista(lista).chave]).some((x) => x.id === id)}
          incluir={(v, lista) => editar(daLista(lista).chave, (a) => ({ novas: [v, ...(a.novas ?? [])], fora: a.fora?.filter((x) => x !== v.id) }))}
        />

        {listas.map((l) => (
          <Itens key={l.chave} {...l} titulo={lugar} graus={carta.graus} m={atual.aulas[l.chave] ?? {}} editar={(parte) => editar(l.chave, parte)} />
        ))}
      </section>

      <section aria-labelledby="t-textos">
        <h2 id="t-textos">Textos da página inicial</h2>
        <p>Deixe em branco para voltar ao texto original.</p>
        <div className="campos textos">
          {Object.entries(textosInicio).map(([campo, { nome, padrao, max }]) => (
            <label key={campo}>
              {nome}
              <input
                type="text"
                maxLength={max}
                placeholder={padrao}
                value={atual.inicio[campo] ?? ""}
                onChange={(e) => {
                  const valor = e.target.value;
                  setAviso(null);
                  setAtual((a) => {
                    const { [campo]: _, ...outros } = a.inicio;
                    return { ...a, inicio: valor.trim() ? { ...outros, [campo]: valor } : outros };
                  });
                }}
              />
            </label>
          ))}
        </div>
      </section>

      <div className="publicar">
        <p role="status" className={aviso?.erro ? "erro" : undefined}>{aviso?.texto ?? (mudou ? "Há mudanças que ainda não foram publicadas." : "Nenhuma mudança para publicar.")}</p>
        <button type="button" className="botao secundario" disabled={!mudou || indo} onClick={() => { setAtual(salvo.mudancas); setAviso(null); }}>Desfazer</button>
        <button type="button" className="botao" disabled={!mudou || indo} onClick={enviar}>{indo ? "Publicando…" : "Publicar"}</button>
      </div>
    </>
  );
}

function Itens({ originais, nome, lista, titulo, graus, m, editar }) {
  const itens = aplicar(originais, m);
  const retiradas = originais.filter((v) => m.fora?.includes(v.id));
  if (lista && !itens.length && !retiradas.length) return null;
  const endereco = (id) => `https://www.youtube.com/${lista ? "playlist?list=" : "watch?v="}${id}`;

  return (
    <>
      <h3>{itens.length} {nome(itens.length)} em {titulo}</h3>
      <ul className="lista">
        {itens.map((v) => {
          const nova = m.novas?.some((x) => x.id === v.id);
          return (
            <li key={v.id}>
              <span>
                <a href={endereco(v.id)} target="_blank" rel="noopener noreferrer">{v.nome ?? titulo}</a>
                <small>{v.canal}{v.min && `, ${v.min} min`}{nova && ", incluída por você"}</small>
              </span>
              <select
                aria-label={`Nível de ${v.nome ?? titulo}`}
                value={v.grau}
                onChange={(e) => {
                  const g = e.target.value;
                  editar((a) => {
                    if (nova) return { novas: a.novas.map((x) => (x.id === v.id ? { ...x, grau: g } : x)) };
                    const { [v.id]: _, ...grau } = a.grau ?? {};
                    return { grau: originais.find((x) => x.id === v.id).grau === g ? grau : { ...grau, [v.id]: g } };
                  });
                }}
              >
                {graus.map((g) => <option key={g.id} value={g.id}>{g.nome}</option>)}
              </select>
              <button
                type="button"
                className="botao secundario"
                aria-label={`Tirar ${v.nome ?? titulo}`}
                onClick={() => editar((a) => {
                  const { [v.id]: _, ...grau } = a.grau ?? {};
                  const doArquivo = originais.some((x) => x.id === v.id);
                  return { grau, novas: a.novas?.filter((x) => x.id !== v.id), fora: doArquivo ? [...(a.fora ?? []), v.id] : a.fora };
                })}
              >Tirar</button>
            </li>
          );
        })}
      </ul>
      {retiradas.length > 0 && (
        <>
          <h3>{lista ? "Playlists retiradas" : "Retiradas"} por você</h3>
          <ul className="lista">
            {retiradas.map((v) => (
              <li key={v.id}>
                <span>{v.nome ?? titulo}<small>{v.canal}</small></span>
                <button type="button" className="botao secundario" aria-label={`Devolver ${v.nome ?? titulo}`} onClick={() => editar((a) => ({ fora: a.fora.filter((x) => x !== v.id) }))}>Devolver</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

function Escolha({ nome, valor, opcoes, mudar }) {
  return (
    <label>
      {nome}
      <select value={valor} onChange={(e) => mudar(Number(e.target.value))}>
        {opcoes.map((o, i) => <option key={o} value={i}>{o}</option>)}
      </select>
    </label>
  );
}

function NovaAula({ graus, soVideo, existe, incluir }) {
  const [erro, setErro] = useState("");
  const [indo, setIndo] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    const form = e.currentTarget, dados = new FormData(form);
    const alvo = lerLink(dados.get("link"));
    if (!alvo) return setErro("Isso não parece um link de vídeo ou de playlist do YouTube.");
    if (alvo.lista && soVideo) return setErro("Aqui entram só vídeos. Para incluir uma playlist, escolha um tópico.");
    if (existe(alvo)) return setErro(`Esta ${alvo.lista ? "playlist" : "aula"} já está aqui.`);
    setIndo(true);
    setErro("");
    try {
      const min = Number(dados.get("min"));
      incluir({ id: alvo.id, ...(await dadosDoYoutube(alvo)), ...(min > 0 && !alvo.lista && { min }), grau: dados.get("grau") }, alvo.lista);
      form.reset();
    } catch (x) {
      setErro(x.message);
    }
    setIndo(false);
  }

  return (
    <form className="campos" onSubmit={enviar}>
      <label className="largo">{soVideo ? "Link do vídeo no YouTube" : "Link do vídeo ou da playlist no YouTube"}<input type="text" name="link" inputMode="url" autoComplete="off" required /></label>
      <label>Nível<select name="grau">{graus.map((g) => <option key={g.id} value={g.id}>{g.nome}</option>)}</select></label>
      <label className="curto">Minutos (opcional)<input type="number" name="min" min="1" max="5999" step="1" /></label>
      <button type="submit" className="botao" disabled={indo}>{indo ? "Buscando…" : "Incluir"}</button>
      <p role="alert" className="erro">{erro}</p>
    </form>
  );
}
