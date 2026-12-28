import { Aula } from "./Filtro";
import { Video } from "./Video";
import { Visto } from "./Visto";

const duracao = (min) => (min < 120 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ""}`);

// nome: usado quando a playlist não tem título próprio
export function Videos({ itens, lista, nome, porHoras }) {
  return (
    <div className={porHoras ? "videos por-horas" : "videos"}>
      {itens.map((v) => (
        <Aula key={v.id} v={{ id: v.id, min: v.min }}>
          <Video id={v.id} lista={lista} capa={lista ? v.capa : v.id} titulo={`${v.nome ?? nome}, ${v.canal}`} />
          <figcaption>
            {porHoras && v.min && <b className="dura">{duracao(v.min)}</b>}
            <strong>{v.nome ?? nome}</strong>
            <span>{v.canal}{!porHoras && v.min && `, ${duracao(v.min)}`}</span>
          </figcaption>
          <Visto id={v.id} rotulo={v.nome ?? v.canal} />
        </Aula>
      ))}
    </div>
  );
}
