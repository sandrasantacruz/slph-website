/**
 * Cabecera de las entrevistas (Sandra, 2 ene 2027): el titular de la página es la frase,
 * debajo el medio, y una línea que cuenta una anécdota sin destriparla ni repetir la portada.
 * En listados y pulpo el título sigue siendo «Medio · acontecimiento».
 * `google`: título para el buscador (primero el gancho, después quién y dónde). `compartir`: tarjeta de WhatsApp y redes.
 * Clave: dirección de la noticia (post.id). Sin entrada aquí, la cabecera es la de siempre.
 * Cada frase, literal y comprobada en el audio; cada línea, leída por Sandra antes de publicar.
 */
export const CABECERAS: Record<string, {
  frase: string;
  gancho: string;
  google?: string;
  /** Resumen para Google, unos 140 caracteres. Sin él, el subtítulo de pulpo. */
  resumen?: string;
  compartir?: { titulo: string; texto: string };
  /** Lo que escribe el botón de WhatsApp tras la frase, como si hablara quien lo envía. */
  mensaje?: string;
}> = {
  'entrevista-en-radio-dunas': {
    frase: 'Si tuviésemos que pagar por vivir, seguro que prestaríamos muchísima más importancia al medio ambiente',
    gancho: 'Lo dijo Sandra Santa Cruz en la radio, al recordar qué respondió cuando le preguntaron si su proyecto tendría futuro en Madrid.',
    mensaje: 'Da que pensar. ¿Tú qué crees? 💙',
    google: 'Un taller sobre el mar para colegios: Sandra Santa Cruz en Radio Dunas',
    resumen: 'Sandra Santa Cruz, autora de Si los peces hablaran…, cuenta qué respondió cuando le preguntaron si su proyecto tendría futuro en Madrid.',
    compartir: {
      titulo: '“Si tuviésemos que pagar por vivir…”',
      texto: 'Lo dijo Sandra Santa Cruz en Radio Dunas. Y contó qué respondió cuando le preguntaron si su proyecto tendría futuro en Madrid.',
    },
  },
  'la-otra-manana-tercera-edicion-2026': {
    frase: 'No se conoce que el mar nos ayuda a respirar',
    gancho: 'Lo dijo Sandra Santa Cruz en la radio. Y contó qué pasó cuando corrió detrás de un señor que había tirado su paquete de tabaco.',
    mensaje: 'Yo no lo sabía. ¿Y tú? 💙',
    google: 'El mar nos ayuda a respirar: Sandra Santa Cruz en Radio Las Palmas',
    resumen: 'Sandra Santa Cruz, autora de Si los peces hablaran…, cuenta qué pasó cuando corrió detrás de un señor que había tirado su paquete de tabaco.',
    compartir: {
      titulo: '“No se conoce que el mar nos ayuda a respirar”',
      texto: 'Lo dijo Sandra Santa Cruz en Radio Las Palmas. Y contó qué pasó cuando corrió detrás de un señor que había tirado su paquete de tabaco.',
    },
  },
};
