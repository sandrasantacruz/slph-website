/**
 * Cabecera de las entrevistas (Sandra, 2 ene 2027): el titular de la página es la frase,
 * debajo el medio, y una línea que cuenta una anécdota sin destriparla ni repetir la portada.
 * En Google, listados y pulpo el título sigue siendo «Medio · acontecimiento».
 * Clave: dirección de la noticia (post.id). Sin entrada aquí, la cabecera es la de siempre.
 * Cada frase, literal y comprobada en el audio; cada línea, leída por Sandra antes de publicar.
 */
export const CABECERAS: Record<string, { frase: string; gancho: string }> = {
  'entrevista-en-radio-dunas': {
    frase: 'Si tuviésemos que pagar por vivir, seguro que prestaríamos muchísima más importancia al medio ambiente',
    gancho: 'Sandra Santa Cruz contó qué respondió cuando le preguntaron si su proyecto tendría futuro en Madrid.',
  },
  'la-otra-manana-tercera-edicion-2026': {
    frase: 'No se conoce que el mar nos ayuda a respirar',
    gancho: 'Sandra Santa Cruz contó qué pasó cuando corrió detrás de un señor que había tirado su paquete de tabaco.',
  },
};
