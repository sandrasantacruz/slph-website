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
  '1t529hs7f6v4gyx': 'Encuentro con la autora', // la autora es Sandra (13 dic 2026)
};

export const esEntrevista = (category?: string) => category === ENTREVISTAS;
// Noticias editoriales (ediciones del cuento): estaban en «Encuentro con el autor» y no son
// encuentros. Etiqueta propia, como el menú «El cuento» (Sandra, 13 dic 2026).
const POR_NOTICIA: Record<string, string> = {
  'segunda-edicion-del-cuento': 'El cuento',
  'tercera-edicion-del-cuento': 'El cuento',
};

export const etiquetaCategoria = (category?: string, postId?: string) =>
  (postId && POR_NOTICIA[postId]) || (category && ETIQUETA[category]) || 'Evento';
