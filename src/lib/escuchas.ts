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
};
