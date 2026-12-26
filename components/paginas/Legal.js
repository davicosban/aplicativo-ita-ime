import Link from "next/link";
import { atualizado, legal } from "@/data/legal";
import { slug } from "@/data/topicos";
import { ApagarDados } from "@/components/ApagarDados";
import { Faixa } from "@/components/Faixa";

export const documentos = Object.keys(legal);

// **negrito** e [texto](endereço); endereço que começa com / fica dentro da carta aberta
const formatar = (texto, base) => texto.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/).map((t, i) => {
  if (t.startsWith("**")) return <strong key={i}>{t.slice(2, -2)}</strong>;
  const link = t.match(/^\[(.+)\]\((.+)\)$/);
  if (!link) return t;
  return link[2].startsWith("/") ? <Link key={i} href={base + link[2]}>{link[1]}</Link> : <a key={i} href={link[2]}>{link[1]}</a>;
});

export function Legal({ carta, doc }) {
  const { titulo, resumo, partes } = legal[doc];
  return (
    <>
      <Faixa carta={carta} x={1350} y={3300} titulo={titulo}>
        <p>{resumo}</p>
      </Faixa>
      <div className="pagina legal">
        <p className="fonte">Atualizado em {atualizado}.</p>
        {partes.map(([nome, textos]) => (
          <section key={nome} id={slug(nome)}>
            <h2>{nome}</h2>
            {textos.map((t) => t === "@apagar" ? <ApagarDados key={t} /> : <p key={t}>{formatar(t, carta.base)}</p>)}
          </section>
        ))}
      </div>
    </>
  );
}
