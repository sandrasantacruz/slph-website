/**
 * Etiqueta visible de cada categoría de pulpo (post_categories), para las tarjetas de Noticias.
 * Dos grupos para los filtros: «Entrevistas» (categoría Entrevistas) y «Eventos» (todo lo demás).
 * Decidido con Sandra el 12 dic 2026.
 */
export const ENTREVISTAS = '3afrv0qkpqi667n';

const ETIQUETA: Record<string, string> = {
  [ENTREVISTAS]: 'Entrevista',
  llj8p735wvnfr2h: 'Espectáculo',
  ssj5rg8imbmtse6: 'Taller SLPH',
  ondmoeot6vtqjxx: 'Concienciación',
  q5jw6h7o0x7odgs: 'Proyectos con alma', // en plural: es el nombre de la línea (Sandra, 13 dic 2026)
  ry6jn8zh313h5ke: 'Proyectos con alma', // Acción social, sin uso
  szvljbiiin6od79: 'Feria del libro',
  '0drnqjkmo83hyup': 'Feria del libro', // Ferias, sin uso
  '1t529hs7f6v4gyx': 'Encuentro con el autor',
};

export const esEntrevista = (category?: string) => category === ENTREVISTAS;
export const etiquetaCategoria = (category?: string) =>
  (category && ETIQUETA[category]) || 'Evento';
