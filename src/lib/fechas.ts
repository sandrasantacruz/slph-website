/**
 * Fechas de noticias y eventos en hora de Canarias. El build corre en UTC: sin
 * `timeZone`, un evento a las 00:00 (Canarias) saldría con el día anterior.
 */
const zona = { timeZone: 'Atlantic/Canary' } as const;

export const fechaLarga = new Intl.DateTimeFormat('es-ES', { ...zona, day: 'numeric', month: 'long', year: 'numeric' });
export const fechaDia = new Intl.DateTimeFormat('es-ES', { ...zona, day: 'numeric' });
export const fechaMesCorto = new Intl.DateTimeFormat('es-ES', { ...zona, month: 'short' });

const partes = (d: Date) =>
  Object.fromEntries(fechaLarga.formatToParts(d).map((p) => [p.type, p.value])) as Record<string, string>;

/** «del 20 al 24 de octubre de 2022» · «del 24 de febrero al 2 de marzo de 2021» */
export function rangoFechas(a: Date, b: Date): string {
  const x = partes(a);
  const y = partes(b);
  if (x.year !== y.year) return `del ${fechaLarga.format(a)} al ${fechaLarga.format(b)}`;
  if (x.month !== y.month) return `del ${x.day} de ${x.month} al ${y.day} de ${y.month} de ${y.year}`;
  if (x.day === y.day) return fechaLarga.format(a);
  return `del ${x.day} al ${y.day} de ${y.month} de ${y.year}`;
}
