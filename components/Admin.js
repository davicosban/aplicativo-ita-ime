"use client";
import { useEffect, useMemo, useState } from "react";
import { aplicar, conferir, idValido, textosInicio } from "@/data/regras";
import { BotaoTema } from "./BotaoTema";
import { criarChave, entrar, publicar } from "./github";

const idDoLink = (texto) => {
  const t = texto.trim();
  if (idValido(t)) return t;
  try {
    const u = new URL(t);
    if (!/^((www|m)\.)?youtube\.com$|^youtu\.be$/.test(u.hostname)) return null;
    const id = u.searchParams.get("v") ?? u.pathname.split("/").filter(Boolean).pop();
    return idValido(id) ? id : null;
  } catch {
    return null;
  }
};

async function dadosDoVideo(id) {
  const r = await fetch(`https://www.youtube.com/oembed?${new URLSearchParams({ format: "json", url: `https://www.youtube.com/watch?v=${id}` })}`, { credentials: "omit" })
    .catch(() => { throw new Error("Sem conexão com o YouTube. Tente de novo."); });
  if (r.status === 401 || r.status === 403) throw new Error("O dono deste vídeo não deixa ele tocar em outros sites.");
  if (!r.ok) throw new Error("O YouTube não achou este vídeo. Ele pode ser privado ou ter sido apagado.");
  const { title, author_name } = await r.json();
  return { nome: title.slice(0, 200), canal: author_name.slice(0, 100) };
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

  const chaves = useMemo(() => Object.fromEntries(acervo.flatMap((c) =>
    c.materias.flatMap((m) => m.topicos.map((t) => [`${c.id}/${m.slug}/${t.slug}`, c.graus.map((g) => g.id)])))), [acervo]);
  const mudou = JSON.stringify(atual) !== JSON.stringify(salvo.mudancas);

  useEffect(() => {
    if (!mudou) return;
    const segurar = (e) => e.preventDefault();
    addEventListener("beforeunload", segurar);
    return () => removeEventListener("beforeunload", segurar);
  }, [mudou]);

  const carta = acervo[onde.carta], materia = carta.materias[onde.materia], topico = materia.topicos[onde.topico];
  const id = `${carta.id}/${materia.slug}/${topico.slug}`;
  const m = atual.aulas[id] ?? {};
  const editar = (parte) => {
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

  const lista = aplicar(topico.videos, m);
  const retiradas = topico.videos.filter((v) => m.fora?.includes(v.id));

  return (
    <>
      <h1>Mudar o site</h1>
      <p>Nada muda no site até você apertar “Publicar”.</p>

      <section aria-labelledby="t-aulas">
        <h2 id="t-aulas">Aulas</h2>
        <div className="campos">
          <Escolha nome="Carta" valor={onde.carta} opcoes={acervo.map((c) => c.nome)} mudar={(n) => setOnde({ carta: n, materia: 0, topico: 0 })} />
          <Escolha nome="Matéria" valor={onde.materia} opcoes={carta.materias.map((x) => x.nome)} mudar={(n) => setOnde({ ...onde, materia: n, topico: 0 })} />
          <Escolha nome="Tópico" valor={onde.topico} opcoes={materia.topicos.map((t) => t.titulo)} mudar={(n) => setOnde({ ...onde, topico: n })} />
        </div>

        <NovaAula
          key={id}
          graus={carta.graus}
          existe={(v) => lista.some((x) => x.id === v)}
          incluir={(v) => editar((a) => ({ novas: [v, ...(a.novas ?? [])], fora: a.fora?.filter((x) => x !== v.id) }))}
        />

        <h3>{lista.length} {lista.length === 1 ? "aula" : "aulas"} em {topico.titulo}</h3>
        <ul className="lista">
          {lista.map((v) => {
            const nova = m.novas?.some((x) => x.id === v.id);
            return (
              <li key={v.id}>
                <span>
                  <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer">{v.nome ?? topico.titulo}</a>
                  <small>{v.canal}{v.min && `, ${v.min} min`}{nova && ", incluída por você"}</small>
                </span>
                <select
                  aria-label={`Nível de ${v.nome ?? topico.titulo}`}
                  value={v.grau}
                  onChange={(e) => {
                    const g = e.target.value;
                    editar((a) => {
                      if (nova) return { novas: a.novas.map((x) => (x.id === v.id ? { ...x, grau: g } : x)) };
                      const { [v.id]: _, ...grau } = a.grau ?? {};
                      return { grau: topico.videos.find((x) => x.id === v.id).grau === g ? grau : { ...grau, [v.id]: g } };
                    });
                  }}
                >
                  {carta.graus.map((g) => <option key={g.id} value={g.id}>{g.nome}</option>)}
                </select>
                <button
                  type="button"
                  className="botao secundario"
                  aria-label={`Tirar ${v.nome ?? topico.titulo}`}
                  onClick={() => editar((a) => {
                    const { [v.id]: _, ...grau } = a.grau ?? {};
                    const doArquivo = topico.videos.some((x) => x.id === v.id);
                    return { grau, novas: a.novas?.filter((x) => x.id !== v.id), fora: doArquivo ? [...(a.fora ?? []), v.id] : a.fora };
                  })}
                >Tirar</button>
              </li>
            );
          })}
        </ul>
        {retiradas.length > 0 && (
          <>
            <h3>Retiradas por você</h3>
            <ul className="lista">
              {retiradas.map((v) => (
                <li key={v.id}>
                  <span>{v.nome ?? topico.titulo}<small>{v.canal}</small></span>
                  <button type="button" className="botao secundario" aria-label={`Devolver ${v.nome ?? topico.titulo}`} onClick={() => editar((a) => ({ fora: a.fora.filter((x) => x !== v.id) }))}>Devolver</button>
                </li>
              ))}
            </ul>
          </>
        )}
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

function NovaAula({ graus, existe, incluir }) {
  const [erro, setErro] = useState("");
  const [indo, setIndo] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    const form = e.currentTarget, dados = new FormData(form);
    const id = idDoLink(dados.get("link"));
    if (!id) return setErro("Isso não parece um link de vídeo do YouTube.");
    if (existe(id)) return setErro("Esta aula já está neste tópico.");
    setIndo(true);
    setErro("");
    try {
      const min = Number(dados.get("min"));
      incluir({ id, ...(await dadosDoVideo(id)), ...(min > 0 && { min }), grau: dados.get("grau") });
      form.reset();
    } catch (x) {
      setErro(x.message);
    }
    setIndo(false);
  }

  return (
    <form className="campos" onSubmit={enviar}>
      <label className="largo">Link da aula no YouTube<input type="text" name="link" inputMode="url" autoComplete="off" required /></label>
      <label>Nível<select name="grau">{graus.map((g) => <option key={g.id} value={g.id}>{g.nome}</option>)}</select></label>
      <label className="curto">Minutos (opcional)<input type="number" name="min" min="1" max="5999" step="1" /></label>
      <button type="submit" className="botao" disabled={indo}>{indo ? "Buscando…" : "Incluir aula"}</button>
      <p role="alert" className="erro">{erro}</p>
    </form>
  );
}
