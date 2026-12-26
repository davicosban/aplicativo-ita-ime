// símbolo de farol das cartas náuticas: estrela na posição e o facho em magenta
export function Farol(resto) {
  return (
    <svg className="farol" viewBox="0 0 30 30" width="26" height="26" aria-hidden="true" {...resto}>
      <path className="facho" d="M14.5 16.5C17 9 22 4 28 2c-1 6-5 11.5-13.5 14.500Z" />
      <path d="m12 11 1.5 4.600H18l-3.7 2.7 1.4 4.500L12 20l-3.7 2.8 1.4-4.500L6 15.600h4.500Z" fill="currentColor" />
    </svg>
  );
}
