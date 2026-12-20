/**
 * Bloque «¿Quieres escucharnos?» al final de las entrevistas (Sandra, 1 dic 2026):
 * los enlaces al audio o al vídeo salen del texto y se ven como botones, con la
 * caracola. La clave es la dirección de la noticia (post.id).
 *
 * Reglas (Sandra, 1 dic 2026):
 * - El texto de la noticia no dice «escúchala aquí» ni «en este link»: solo se escucha aquí abajo.
 * - Los botones no llevan verbo: el título del bloque ya lo dice («¿Quieres escucharnos?»).
 * - Si el vídeo ya va insertado en el texto, no se repite aquí.
 * - `medio` del primer botón decide el título: escuchar (radio), ver (tele), leer (prensa escrita).
 */
export type Medio = 'escuchar' | 'ver' | 'leer';
export type Escucha = { texto: string; href: string; nota?: string; medio?: Medio };

export const ESCUCHAS: Record<string, Escucha[]> = {
  // Canarias Radio, Roscas y Cotufas 21 feb 2020 (grabación encontrada en SSD MAC el 19 dic 2026). Fragmento min 6:58
  'roscas-y-cotufas-2020': [
    { texto: '“¿Y quién es Bubli?”', href: '/audio/roscas-y-cotufas-2020-02-21-fragmento.mp3', nota: 'Un fragmento de 1 min 24 s (minuto 6:58)' },
    { texto: 'La entrevista completa', href: '/audio/roscas-y-cotufas-2020-02-21.mp3', nota: 'Roscas y Cotufas · con Kiko Barroso, Canarias Radio · 16 min' },
  ],
  // iVoox La Otra Mañana 2025-07-02, min 11:36-28:23 (encontrada el 4 dic 2026)
  'la-otra-manana-2025-07-02': [
    { texto: 'La entrevista completa', href: '/audio/la-otra-manana-2025-07-02.mp3', nota: 'La Otra Mañana · con Asunción Benítez · 17 min' },
  ],
  // Prensa 2019-2020 (Issuu ya no existe). Crónicas: las dos páginas en Jable desde el 17 dic 2026. Enjoy: nuestra copia + Jable
  'entrevista-en-cronicas-g-c': [
    // Las dos páginas, en Jable (hemeroteca de la ULPGC); enlaces de Antonio Hernández, correo del 16 dic 2026.
    // Nuestra copia de la pág. 50 (/assets/prensa/cronicas-gc-2019-12-pag-50.webp) se queda como archivo.
    { texto: 'Página 50', href: 'https://jable.ulpgc.es/viewer.vm?id=7096596&page=50', nota: 'Crónicas GC nº 48 · en Jable, ULPGC', medio: 'leer' },
    { texto: 'Página 51', href: 'https://jable.ulpgc.es/viewer.vm?id=7096596&page=51', nota: 'Crónicas GC nº 48 · en Jable, ULPGC', medio: 'leer' },
  ],
  'entrevista-en-enjoy': [
    { texto: 'El artículo completo', href: '/assets/prensa/enjoy-el-muelle-2020-01-pag-32.webp', nota: 'Enjoy El Muelle nº 4 · enero – febrero 2020 · pág. 32', medio: 'leer' },
    { texto: 'En la hemeroteca', href: 'https://jable.ulpgc.es/viewer.vm?id=7517337&page=32', nota: 'Enjoy El Muelle nº 4 · en Jable, ULPGC', medio: 'leer' },
  ],
  // iVoox «De la noche al día» 16 jun 2026, 10-11 h, min 35:36-40:40 (3 dic 2026)
  'la-radio-canaria-el-remate-2026': [
    { texto: 'La entrevista completa', href: '/audio/la-radio-canaria-el-remate-2026-06-16.mp3', nota: 'El remate · con Mariam Moragas y Alexis Hernández · 5 min' },
  ],
  'la-otra-manana-tercera-edicion-2026': [
    // Corte de Sandra (min 63-87 del programa de iVoox), guardado en la web y en Drive (2 dic 2026)
    { texto: 'La entrevista completa', href: '/audio/la-otra-manana-2026-10-01.mp3', nota: 'La Otra Mañana · con Asunción Benítez · 24 min' },
    { texto: 'Noa, con 5 años', href: '/noticias/radio-las-palmas-la-pequena-betta-2023', nota: 'La entrevista que recordó Asunción' },
  ],
  // Audio del WhatsApp de Sandra (1 dic 2026). El vídeo «Hola, Sandra» va insertado en el texto.
  'radio-las-palmas-la-pequena-betta-2023': [
    { texto: 'La entrevista completa', href: '/audio/la-otra-manana-2023-noa.mp3', nota: 'La Otra Mañana · con Asunción Benítez, Noa y Sandra · 35 min' },
  ],
  // Audio que Sandra tenía en su WhatsApp (1 dic 2026), guardado en la propia web
  'entrevista-en-radio-dunas': [
    { texto: '“¿Y en Madrid?”', href: '/audio/radio-dunas-mercy-garcia-2021-fragmento.mp3', nota: 'Un fragmento de 1 min 34 s (minuto 20:05)' },
    { texto: 'La entrevista completa', href: '/audio/radio-dunas-mercy-garcia-2021.mp3', nota: 'Radio Dunas · con Mercy García, 2 de junio de 2021 · 30 min' },
  ],
  // Audio del WhatsApp de Sandra (1 dic 2026); sin los 26 s iniciales de una canción comercial
  'la-otra-manana-radio-las-palmas-2020': [
    { texto: '“Les duele la tripita”', href: '/audio/la-otra-manana-2020-fragmento.mp3', nota: 'Un fragmento de 1 min 13 s (minuto 14:08)' },
    { texto: 'La entrevista completa', href: '/audio/la-otra-manana-2020.mp3', nota: 'La Otra Mañana · con Asunción Benítez, Radio Las Palmas · 25 min' },
  ],
  // La Mirilla (Radio Agüimes), descargadas de iVoox el 2 dic 2026
  'radio-aguimes-la-mirilla-2021': [
    { texto: 'La entrevista completa', href: '/audio/radio-aguimes-la-mirilla-2021-04-14.mp3', nota: 'La Mirilla · con Jerónimo Romero, Radio Agüimes · 11 min' },
  ],
  'radio-aguimes-la-mirilla-2022': [
    { texto: '“Seño, haznos magia”', href: '/audio/radio-aguimes-la-mirilla-2022-12-23-fragmento.mp3', nota: 'Un fragmento de 1 min 27 s (minuto 11:05)' },
    { texto: 'La entrevista completa', href: '/audio/radio-aguimes-la-mirilla-2022-12-23.mp3', nota: 'La Mirilla · con Jerónimo Romero, Radio Agüimes · 22 min' },
  ],
  // Radio Faro, «El Batiburrillo» con Nery Pérez (iVoox «Sin los peces hablaran», 2 dic 2026)
  'radio-faro': [
    { texto: '“El angelote”', href: '/audio/radio-faro-2022-12-20-fragmento.mp3', nota: 'Un fragmento de 1 min 37 s (minuto 7:16)' },
    { texto: 'La entrevista completa', href: '/audio/radio-faro-2022-12-20.mp3', nota: 'El Batiburrillo · con Nery Pérez, Radio Faro · 19 min' },
  ],
  // Buenos Días a las 8, 12 jun 2026 (archivo de Drive), sin la retransmisión de la llegada del Papa
  'radio-las-palmas-fiestas-fundacionales-2026': [
    { texto: 'La entrevista', href: '/audio/radio-las-palmas-dulce-maria-2026-06-12.mp3', nota: 'Buenos Días a las 8 · con Dulce María Facundo · 7 min, sin la retransmisión de la llegada del Papa' },
  ],
  // Café de Tarde, 12 jun 2026 (iVoox «Café De Tarde 2026-06-12», min 8:13-24:18)
  'radio-las-palmas-cafe-de-tarde-2026': [
    { texto: 'La entrevista completa', href: '/audio/radio-las-palmas-manolo-santana-2026-06-12.mp3', nota: 'Café de Tarde · con Manolo Santana · 16 min' },
  ],
  // La Otra Mañana 2020 (archivo de Drive «Entrevistas SLPH (archivo)»)
  'la-otra-manana-vuelta-al-magazine-2020': [
    { texto: 'Hola, soy Bella Azul', href: '/audio/la-otra-manana-2020-06-05-fragmento.mp3', nota: 'Un fragmento de 1 min (minuto 11:46)' },
    { texto: 'La entrevista completa', href: '/audio/la-otra-manana-2020-06-05.mp3', nota: 'La Otra Mañana · con Asunción Benítez, Radio Las Palmas · 17 min' },
  ],
  'la-otra-manana-octubre-2020': [
    { texto: '“La cara y la cruz de la moneda”', href: '/audio/la-otra-manana-2020-10-21-fragmento.mp3', nota: 'Un fragmento de 1 min 31 s (minuto 2:04)' },
    { texto: 'La entrevista completa', href: '/audio/la-otra-manana-2020-10-21.mp3', nota: 'La Otra Mañana · con Asunción Benítez, Radio Las Palmas · 14 min' },
  ],
  // X La Cara (Radio ECCA), 13 feb 2021, iVoox; la encontró Cristina García
  'radio-ecca-2021': [
    { texto: '“¿La cultura es segura?”', href: '/audio/radio-ecca-x-la-cara-2021-02-13-fragmento.mp3', nota: 'Un fragmento de 1 min 43 s (minuto 9:43)' },
    { texto: 'La entrevista completa', href: '/audio/radio-ecca-x-la-cara-2021-02-13.mp3', nota: 'X La Cara · con Cristina García, Radio ECCA · 14 min' },
  ],
  // Dulce María Facundo (Radio Las Palmas): audios del WhatsApp de Sandra
  'radio-las-palmas-ciudad-alta-2024': [
    { texto: 'La entrevista completa', href: '/audio/radio-las-palmas-dulce-maria-2024-06-06.mp3', nota: 'Radio Las Palmas · con Dulce María Facundo · 12 min' },
  ],
  'radio-las-palmas-nino-hospitalizado-2025': [
    { texto: '“Una historia personal”', href: '/audio/radio-las-palmas-dulce-maria-2025-05-13-fragmento.mp3', nota: 'Un fragmento de 40 s (minuto 2:24)' },
    { texto: 'La entrevista completa', href: '/audio/radio-las-palmas-dulce-maria-2025-05-13-v2.mp3', nota: 'Buenos Días Gran Canaria · con Dulce María Facundo · 6 min' },
  ],
  'radio-las-palmas-leon-y-castillo-2025': [
    { texto: '“Cuando se quiere, se puede”', href: '/audio/radio-las-palmas-dulce-maria-2025-06-12-fragmento.mp3', nota: 'Un fragmento de 20 s (minuto 1:06)' },
    { texto: 'La entrevista completa', href: '/audio/radio-las-palmas-dulce-maria-2025-06-12.mp3', nota: 'Radio Las Palmas · con Dulce María Facundo · 9 min' },
  ],
  // Estreno del musical, 2016 (mismos enlaces que en Repercusión › Prensa)
  'si-los-peces-hablaran-denuncia-la-contaminacion-del-medio-marino-la-provincia': [
    { texto: 'El artículo completo', medio: 'leer', href: 'https://www.laprovincia.es/cultura/2016/07/14/peces-hablaran-denuncia-contaminacion-medio-9881951.html', nota: 'En La Provincia · julio de 2016' },
  ],
  'si-los-peces-hablaran-un-espectaculo-multidisciplinar-en-defensa-del-mar-el-diario': [
    { texto: 'El artículo completo', medio: 'leer', href: 'https://www.eldiario.es/canariasahora/cultura/hablaran-espectaculo-multidisciplinar-defensa-mar_1_3921160.html', nota: 'En elDiario.es · julio de 2016' },
  ],
  'si-los-peces-hablaran-en-el-espejo-canario': [
    // Audio de iVoox guardado en la web y en Drive (2 dic 2026)
    { texto: 'La entrevista completa', href: '/audio/el-espejo-canario-2016-completa.mp3', nota: 'El Espejo Canario · días antes del estreno · 4 min' },
  ],
};
