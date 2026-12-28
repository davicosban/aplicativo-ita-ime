import { resposta } from "@/data/contas";

const falar = (t) => t.replace(/log_\{([^}]+)\} (\([^)]+\)|\S+)/g, "log de $2 na base $1").replace(/\^\{([^}]+)\}/g, " elevado a $1 ")
  .replace(/_\{([^}]+)\}/g, " $1").replace(/_{3}/g, " espaço em branco ").replace(/√/g, "raiz de ").replace(/∛/g, "raiz cúbica de ").replace(/(?<=[a-zA-Z])\//g, " por ").replace(/\//g, " sobre ").replace(/−/g, "menos ").replace(/×|·/g, "vezes").replace(/÷/g, "dividido por").replace(/\s+/g, " ");

// "3/4", "x^{2}" e "log_{2}" com cara de matemática; o leitor de tela ouve a versão por extenso
export function Conta({ t }) {
  return (
    <>
      <span aria-hidden="true">
        {t.split(/(√?\d+\/√?\d+|\^\{[^}]+\}|_\{[^}]+\})/).map((parte, i) => {
          if (i % 2 === 0) return parte;
          if (parte[0] === "^") return <sup key={i}>{parte.slice(2, -1)}</sup>;
          if (parte[0] === "_") return <sub key={i}>{parte.slice(2, -1)}</sub>;
          const [n, d] = parte.split("/");
          return <span key={i} className="sobre"><span>{n}</span><span>{d}</span></span>;
        })}
      </span>
      <span className="oculto">{falar(t)}</span>
    </>
  );
}

// o que aparece para quem erra: a regra, nos treinos de língua, ou a equação base e a conta
export const Porque = ({ q }) => (q.regra ? <p className="conta-regra">{q.regra}</p> : q.como ? <Como q={q} /> : null);

// "preparo; equação base = conta" vira linhas, e a resposta fecha a última
export function Como({ q }) {
  const partes = q.como.split("; ");
  return <ul className="conta-como">{partes.map((t, i) => <li key={t}><Conta t={i < partes.length - 1 || t.endsWith(` = ${resposta(q)}`) ? t : `${t} = ${resposta(q)} ${q.u}`} /></li>)}</ul>;
}
