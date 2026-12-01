/**
 * Bloque «¿Quieres escucharnos?» al final de las entrevistas (Sandra, 1 dic 2026):
 * los enlaces al audio o al vídeo salen del texto y se ven como botones, con la
 * caracola. La clave es la dirección de la noticia (post.id).
 */
export type Escucha = { texto: string; href: string; nota?: string };

export const ESCUCHAS: Record<string, Escucha[]> = {
  'la-otra-manana-tercera-edicion-2026': [
    { texto: 'Escucha la entrevista completa', href: 'https://www.ivoox.com/otra-manana-2026-10-01-audios-mp3_rf_181516875_1.html', nota: 'En iVoox · nuestra parte empieza en el minuto 63' },
    { texto: 'Escucha a Noa con 5 años', href: '/noticias/radio-las-palmas-la-pequena-betta-2023', nota: 'La entrevista que recordó Asunción' },
  ],
  'radio-las-palmas-la-pequena-betta-2023': [
    { texto: 'Escucha la entrevista completa', href: 'https://youtu.be/JVAmPS6gm6U', nota: 'En YouTube · con Sandra y Noa' },
    { texto: 'Escucha a Noa', href: '/repercusion#noa', nota: 'Su parte de la entrevista' },
  ],
  'entrevista-en-canarias-es-cultura': [
    { texto: 'Mira la entrevista completa', href: 'https://www.youtube.com/watch?v=_RUOlmfTVug', nota: 'En YouTube · Canarias es Cultura, 31/03/24' },
  ],
  // Audio que Sandra tenía en su WhatsApp (1 dic 2026), guardado en la propia web
  'entrevista-en-radio-dunas': [
    { texto: 'Escucha: “¿Y en Madrid?”', href: '/audio/radio-dunas-mercy-garcia-2021-fragmento.mp3', nota: 'Un fragmento de 1 min 36 s (minuto 20:15)' },
    { texto: 'Escucha la entrevista completa', href: '/audio/radio-dunas-mercy-garcia-2021.mp3', nota: 'Radio Dunas · con Mercy García, 2 de junio de 2021 · 30 min' },
  ],
  // Audio del WhatsApp de Sandra (1 dic 2026); sin los 26 s iniciales de una canción comercial
  'la-otra-manana-radio-las-palmas-2020': [
    { texto: 'Escucha: “les duele la tripita”', href: '/audio/la-otra-manana-2020-fragmento.mp3', nota: 'Un fragmento de 1 min 13 s (minuto 14:13)' },
    { texto: 'Escucha la entrevista completa', href: '/audio/la-otra-manana-2020.mp3', nota: 'La Otra Mañana · con Asunción Benítez, Radio Las Palmas · 25 min' },
  ],
  // Estreno del musical, 2016 (mismos enlaces que en Repercusión › Prensa)
  'si-los-peces-hablaran-denuncia-la-contaminacion-del-medio-marino-la-provincia': [
    { texto: 'Lee el artículo completo', href: 'https://www.laprovincia.es/cultura/2016/07/14/peces-hablaran-denuncia-contaminacion-medio-9881951.html', nota: 'En La Provincia · julio de 2016' },
  ],
  'si-los-peces-hablaran-un-espectaculo-multidisciplinar-en-defensa-del-mar-el-diario': [
    { texto: 'Lee el artículo completo', href: 'https://www.eldiario.es/canariasahora/cultura/hablaran-espectaculo-multidisciplinar-defensa-mar_1_3921160.html', nota: 'En elDiario.es · julio de 2016' },
  ],
  'si-los-peces-hablaran-en-el-espejo-canario': [
    { texto: 'Escucha la entrevista completa', href: 'https://www.ivoox.com/noticia-sabrosa-si-peces-hablaran-audios-mp3_rf_12196242_1.html', nota: 'En iVoox · El Espejo Canario, 14 de julio de 2016' },
  ],
};
