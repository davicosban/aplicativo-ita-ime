"use client";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { balancear, conferir, equacoes, feitasValidas } from "@/data/balancear";
import { gravar, lerGuardado, useGuardado } from "./guardado";

const nenhuma = [];

function Especie({ f }) {
  const [corpo, carga] = f.split("^");
  return <span className="especie">{corpo.split(/(\d+)/).map((t, i) => (i % 2 ? <sub key={i}>{t}</sub> : t))}{carga && <sup>{carga.replace("-", "−")}</sup>}</span>;
}
const daCarga = (n) => (n > 0 ? `+${n}` : String(n).replace("-", "−"));

export function Balancear() {
  const guardadas = useGuardado("balanceadas", nenhuma);
  const feitas = useMemo(() => new Set(feitasValidas(guardadas)), [guardadas]);
  const [g, setG] = useState(0);
  const [i, setI] = useState(0);
  const [coef, setCoef] = useState({});
  const [conta, setConta] = useState(null); // resultado da conferência
  const [vista, setVista] = useState(false);
  const quadro = useRef(null);

  // o endereço pode trazer o tipo: #redox
  useEffect(() => {
    const k = equacoes.findIndex((x) => x.id === location.hash.slice(1));
    if (k > 0) setG(k);
  }, []);

  const grupo = equacoes[g];
  const e = grupo.lista[i];
  const todos = [...e.esq, ...e.dir];
  const numeros = todos.map((_, k) => Math.max(1, Number(coef[k]) || 1));

  const ir = (ng, ni) => {
    setG(ng);
    setI(ni);
    setCoef({});
    setConta(null);
    setVista(false);
  };
  const seguir = () => {
    ir(g, (i + 1) % grupo.lista.length);
    quadro.current.focus();
  };
  const ver = (ev) => {
    ev.preventDefault();
    const c = conferir(e, numeros);
    setConta(c);
    if (c.certa && c.menor && !vista) gravar("balanceadas", [...new Set([...feitasValidas(lerGuardado("balanceadas")), e.id])]);
  };
  const mostrar = () => {
    const r = balancear(e.esq, e.dir);
    setCoef(Object.fromEntries(r.map((n, k) => [k, String(n)])));
    setVista(true);
    setConta(conferir(e, r));
  };
  const pronta = conta?.certa && conta.menor;

  const lado = (lista, desde) => lista.map((f, k) => (
    <Fragment key={f}>
      {k > 0 && <span className="mais">+</span>}
      <span className="termo">
        <input inputMode="numeric" pattern="[0-9]*" maxLength={3} placeholder="1" autoComplete="off" aria-label={`Coeficiente de ${f.replace("^", " ")}`} value={coef[desde + k] ?? ""} onChange={(ev) => { setCoef({ ...coef, [desde + k]: ev.target.value.replace(/\D/g, "") }); setConta(null); }} />
        <Especie f={f} />
      </span>
    </Fragment>
  ));

  return (
    <div className="balanceamento">
      <div className="balanceamento-tipos" role="group" aria-label="Tipo de equação">
        {equacoes.map((x, k) => (
          <button key={x.id} type="button" aria-pressed={k === g} onClick={() => ir(k, 0)}>
            {x.nome}<small>{x.lista.filter((q) => feitas.has(q.id)).length} de {x.lista.length}</small>
          </button>
        ))}
      </div>
      <section ref={quadro} tabIndex={-1} aria-labelledby="t-equacao" className="balanceamento-vez">
        <p>Equação {i + 1} de {grupo.lista.length}{feitas.has(e.id) && ", já balanceada"}</p>
        <h2 id="t-equacao">{e.nome}</h2>
        <form onSubmit={ver}>
          <div className="equacao">
            <span className="lado">{lado(e.esq, 0)}</span>
            <span className="vira"><svg viewBox="0 0 40 16" width="40" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M1 8h36m-6-6 7 6-7 6" /></svg><span className="oculto">produz</span></span>
            <span className="lado">{lado(e.dir, e.esq.length)}</span>
          </div>
          <p className="balanceamento-dica">{grupo.dica} Campo vazio vale 1.</p>
          <div className="acoes">
            {pronta ? <button type="button" className="botao" onClick={seguir}>Próxima equação</button> : <button type="submit" className="botao">Conferir</button>}
            {!pronta && <button type="button" className="botao secundario" onClick={seguir}>Pular</button>}
            {!pronta && conta && <button type="button" className="botao secundario" onClick={mostrar}>Ver a resposta</button>}
          </div>
        </form>
        <div role="status">
          {conta && <p className="balanceamento-veredito">{pronta ? (vista ? "Esta é a resposta. Confira a conta de cada elemento abaixo." : `Certa. Os dois lados têm os mesmos átomos${grupo.id === "ionicas" ? " e a mesma carga" : ""}.`) : conta.certa ? "Os átomos fecham, mas dá para dividir todos os coeficientes pelo mesmo número." : "Ainda não. Veja o que falta igualar."}</p>}
        </div>
        {conta && (
          <table className="balanceamento-conta">
            <caption className="oculto">Átomos e carga dos dois lados</caption>
            <thead><tr><th scope="col">Elemento</th><th scope="col">Reagentes</th><th scope="col">Produtos</th><th scope="col"><span className="oculto">Situação</span></th></tr></thead>
            <tbody>
              {conta.itens.map((x) => (
                <tr key={x.el} data-falta={x.a !== x.b || undefined}>
                  <th scope="row">{x.el === "carga" ? "Carga total" : x.el}</th>
                  <td>{x.el === "carga" ? daCarga(x.a) : x.a}</td>
                  <td>{x.el === "carga" ? daCarga(x.b) : x.b}</td>
                  <td>{x.a === x.b ? "igual" : "diferente"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
