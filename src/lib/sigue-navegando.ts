/**
 * «Sigue navegando» (Sandra, 5 dic 2026): al final de cada noticia, dos enlaces a páginas
 * estratégicas según la categoría de pulpo, para que ninguna noticia quede aislada. Uno de
 * los dos lleva, cuando tiene sentido, a una página con poca divulgación (autora, ilustrador,
 * cuadernillo, Club, Lee un fragmento, Sobre el cuento, Realidad aumentada, Puntos Azules).
 * Las EXCEPCIONES por noticia mandan sobre la categoría.
 */
import medios from '../assets/portadas-entrevistas/medios.json';

export type Destino = { href: string; antetitulo: string; texto: string };

const D = {
  medios: { href: '/repercusion/en-los-medios/', antetitulo: 'en los medios', texto: 'Zambúllete en nuestras entrevistas' },
  autora: { href: '/autor/', antetitulo: 'la autora', texto: 'Conoce a Sandra Santa Cruz' },
  programadores: { href: '/programa/#para-programadores', antetitulo: 'para teatros y ayuntamientos', texto: 'Lleva el espectáculo a tu escenario' },
  galeriaEsp: { href: '/galeria/#espectaculos', antetitulo: 'galería', texto: 'Los espectáculos, en imágenes' },
  aula: { href: '/programa/#para-tu-centro', antetitulo: 'para el profesorado', texto: 'Lleva el mar a tu aula' },
  galeriaAulas: { href: '/galeria/#talleres', antetitulo: 'galería', texto: 'En las aulas, en imágenes' },
  galeria: { href: '/galeria/', antetitulo: 'galería', texto: 'SLPH en imágenes' },
  cuadernillo: { href: '/cuadernillo/', antetitulo: 'el cuadernillo', texto: 'Actividades para seguir aprendiendo' },
  club: { href: '/club/', antetitulo: 'Club SLPH', texto: 'Cuéntaselo a alguien' },
  patrocina: { href: '/colabora/#colaborar', antetitulo: 'colabora', texto: 'Patrocina un proyecto' },
  fragmento: { href: '/lee-un-fragmento/', antetitulo: 'el cuento', texto: 'Lee un fragmento' },
  comprar: { href: '/comprar/', antetitulo: 'el cuento', texto: 'Dónde comprarlo' },
  cuento: { href: '/sobre-el-cuento/', antetitulo: 'el cuento', texto: 'Descubre la historia de Lorena' },
  ilustrador: { href: '/ilustrador/', antetitulo: 'el ilustrador', texto: 'Cómo nacieron las ilustraciones' },
  ra: { href: '/realidad-aumentada/', antetitulo: 'realidad aumentada', texto: 'Cómo cobra vida el cuento' },
  puntosAzules: { href: '/colabora/#puntos-azules', antetitulo: 'para bibliotecas', texto: 'Hazte Punto Azul' },
} satisfies Record<string, Destino>;

/** Por id de categoría de pulpo (post_categories). */
const POR_CATEGORIA: Record<string, [Destino, Destino]> = {
  '3afrv0qkpqi667n': [D.medios, D.autora], // Entrevistas
  llj8p735wvnfr2h: [D.programadores, D.galeriaEsp], // Espectáculos
  ssj5rg8imbmtse6: [D.aula, D.cuadernillo], // Talleres SLPH
  ondmoeot6vtqjxx: [D.galeria, D.club], // Eventos de Concienciación
  q5jw6h7o0x7odgs: [D.cuadernillo, D.patrocina], // Proyectos con alma
  ry6jn8zh313h5ke: [D.cuadernillo, D.patrocina], // Acción social (sin uso; se unificó en Proyectos con alma)
  szvljbiiin6od79: [D.fragmento, D.comprar], // Ferias del Libro
  '0drnqjkmo83hyup': [D.fragmento, D.comprar], // Ferias
  '1t529hs7f6v4gyx': [D.autora, D.cuento], // Encuentros con el autor
};

/** Excepciones por id de noticia (el de la URL). */
const POR_NOTICIA: Record<string, [Destino, Destino]> = {
  // 2.ª edición y realidad aumentada
  'rtv-canarias': [D.medios, D.ra],
  'radio-aguimes-la-mirilla-2022': [D.medios, D.ra],
  // 2.ª edición: el tráiler y la historia, en Lee un fragmento (Sandra, 21 dic 2026)
  'segunda-edicion-del-cuento': [D.autora, D.fragmento],
  // presentación del cuento
  'poema-del-mar': [D.cuento, D.ilustrador],
  'si-los-peces-hablaran-de-musical-a-cuento': [D.galeriaEsp, D.ilustrador],
  // bibliotecas → Puntos Azules
  'biblioteca-publica-municipal-de-mogan': [D.puntosAzules, D.galeria],
  'biblioteca-municipal-de-arucas': [D.puntosAzules, D.galeria],
  'biblioteca-publica-del-estado-en-las-palmas': [D.puntosAzules, D.galeria],
  'taller-biblioteca-insular-abril-2021': [D.puntosAzules, D.cuadernillo],
  'biblioteca-insular': [D.puntosAzules, D.cuadernillo],
  'biblioteca-dolores-campos-herrera': [D.puntosAzules, D.autora],
  'dia-internacional-de-las-bibliotecas-2022': [D.puntosAzules, D.galeriaEsp],
  'rueda-de-prensa-en-maspalomas': [D.puntosAzules, D.galeriaEsp],
};

const POR_DEFECTO: [Destino, Destino] = [{ href: '/programa/', antetitulo: 'el programa', texto: 'Qué es SLPH' }, D.galeria];

export function sigueNavegando(id: string, category?: string): [Destino, Destino] {
  const destinos = POR_NOTICIA[id] || (category && POR_CATEGORIA[category]) || POR_DEFECTO;
  // Las entrevistas ya enlazan «En los medios» en el bloque «más entrevistas»: aquí, otro camino (Sandra, 2 ene 2027).
  return id in medios ? (destinos.map((d) => (d === D.medios ? D.aula : d)) as [Destino, Destino]) : destinos;
}
