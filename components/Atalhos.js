import Link from "next/link";

// Links de apoio em linhas com título, no lugar de uma parede de botões. grupos: [título, [[nome, endereço], ...]]; o que não vale vem false.
export function Atalhos({ base, grupos }) {
  const cheios = grupos.map(([nome, links]) => [nome, links.filter(Boolean)]).filter(([, links]) => links.length);
  return (
    <div className="estojo atalhos">
      <dl>
        {cheios.map(([nome, links]) => (
          <div key={nome}>
            <dt>{nome}</dt>
            {links.map(([rotulo, para]) => <dd key={para}><Link href={`${base}/aulas${para}`}>{rotulo}</Link></dd>)}
          </div>
        ))}
      </dl>
    </div>
  );
}
