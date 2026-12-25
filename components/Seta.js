export function Seta({ para }) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={para === "esquerda" ? "M17 10H3m6-6-6 6 6 6" : "M3 10h14m-6-6 6 6-6 6"} />
    </svg>
  );
}
