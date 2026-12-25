// Curvas de nível: quanto mais alto o conteúdo, mais curvas.
const curvas = [
  "M12 8.6c2.2-.4 3.6 1.2 3.4 3.2-.2 2-1.6 3.4-3.6 3.3-1.9-.1-3.2-1.5-3-3.4.1-1.7 1.4-2.8 3.2-3.1Z",
  "M12.3 5.2c3.9-.5 6.7 2.2 6.4 6.2-.3 4.1-2.9 7.1-6.9 6.9-3.9-.2-6.6-2.9-6.3-6.7.3-3.6 3.1-6 6.8-6.4Z",
  "M12.6 1.8c5.7-.5 9.8 3.4 9.5 9.2-.4 6.3-4.4 10.8-10.3 10.6C6 21.4 1.9 17.5 2.2 11.9 2.6 6.5 6.9 2.3 12.6 1.8Z",
];
const altura = { base: 1, vestibular: 2, ita: 3 };

export function Nivel({ id }) {
  return (
    <svg className="nivel" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {curvas.slice(0, altura[id]).map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
