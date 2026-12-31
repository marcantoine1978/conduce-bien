/** Formato general: 6 caracteres con guion (ABC-123 en autos, 1234-AB en motos). */
export function normalizarPlaca(valor: string): string | null {
  const c = valor.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (c.length !== 6 || !/[0-9]/.test(c) || !/[A-Z]/.test(c)) return null;
  const moto = /^\d{4}/.test(c);
  return moto ? `${c.slice(0, 4)}-${c.slice(4)}` : `${c.slice(0, 3)}-${c.slice(3)}`;
}
