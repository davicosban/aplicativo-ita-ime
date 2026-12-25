import { capas } from "@/data/capas";
import { Video } from "./Video";
import { Visto } from "./Visto";

const duracao = (min) => (min < 120 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ""}`);

// nome: usado quando a playlist não tem título próprio
export function Videos({ itens, lista, nome }) {
  return (
    <div className="videos">
      {itens.map((v) => (
        <figure key={v.id}>
          <Video id={v.id} lista={lista} capa={lista ? capas[v.id] : v.id} titulo={`${v.nome ?? nome}, ${v.canal}`} />
          <figcaption>
            <strong>{v.nome ?? nome}</strong>
            <span>{v.canal}{v.min && `, ${duracao(v.min)}`}</span>
          </figcaption>
          <Visto id={v.id} rotulo={v.nome ?? v.canal} />
        </figure>
      ))}
    </div>
  );
}
