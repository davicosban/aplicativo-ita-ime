import katex from "katex";

const macros = { "\\sen": "\\operatorname{sen}", "\\tg": "\\operatorname{tg}" };

// Desenhada na montagem do site: nada de KaTeX vai para o navegador além do CSS e das letras.
// Relações separadas por vírgula viram pedaços, que quebram de linha no celular.
export function Formula({ tex }) {
  return (
    <span className="formula">
      {tex.split(/,\\q?quad\s*/).map((parte) => (
        <span key={parte} dangerouslySetInnerHTML={{ __html: katex.renderToString(`\\displaystyle ${parte}`, { macros: { ...macros }, throwOnError: true, strict: "error" }) }} />
      ))}
    </span>
  );
}
