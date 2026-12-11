// Números con punto de miles (igual en servidor y cliente, sin depender del locale)
export const fullNumber = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// Números cortos: 694K, 1,2M; bajo 10.000 se muestra completo
export function shortNumber(n: number) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1).replace(".", ",")}M`;
  if (n >= 1e4) return `${Math.round(n / 1000)}K`;
  return fullNumber(n);
}
