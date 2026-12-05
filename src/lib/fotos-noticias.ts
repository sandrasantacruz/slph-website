/**
 * Fotos «detrás de los micrófonos» al final de algunas noticias (Sandra, 1 dic 2026).
 * Van en la web, no en pulpo. La clave es la dirección de la noticia (post.id).
 * Solo con permiso de las personas que salen (en menores, de su familia).
 */
export type FotoNoticia = { src: string; alt: string; pie: string; ancho: number; alto: number };
export type GaleriaNoticia = { titulo: string; fotos: FotoNoticia[] };

export const FOTOS_NOTICIAS: Record<string, GaleriaNoticia> = {
  // Fotos de Drive («Eventos_Arguineguín…», dic 2018). Sin caras de escolares de frente: no consta
  // autorización para estos eventos (Sandra, 5 dic 2026).
  'biblioteca-publica-municipal-de-mogan': {
    titulo: 'primera parada: Arguineguín',
    fotos: [
      { src: '/assets/noticias/mogan-2018/1-bella-azul-paciencia.webp', ancho: 900, alto: 1200, pie: 'la Bella Azul y doña Paciencia', alt: 'La Bella Azul, una mujer y doña Paciencia sobre el escenario de Arguineguín, junto al cartel de Si los peces hablaran…' },
      { src: '/assets/noticias/mogan-2018/2-escolares-escenario.webp', ancho: 1200, alto: 900, pie: 'escolares de todo el municipio', alt: 'Escolares sentados de espaldas ante el escenario de Arguineguín, con la pantalla de Si los peces hablaran… al fondo' },
    ],
  },
  // Fotos de Drive («Eventos_Biblioteca de Arucas…», cámara: 20 dic 2018). Escolares solo de espaldas.
  'biblioteca-municipal-de-arucas': {
    titulo: 'seis días después, Arucas',
    fotos: [
      { src: '/assets/noticias/arucas-2018/2-bella-azul-escena.webp', ancho: 1200, alto: 798, pie: 'la Bella Azul, ante los escolares', alt: 'La Bella Azul habla en el escenario del auditorio de la Biblioteca de Arucas ante escolares sentados de espaldas' },
      { src: '/assets/noticias/arucas-2018/3-bella-azul-cartel.webp', ancho: 900, alto: 1200, pie: 'el mar, en la biblioteca', alt: 'La Bella Azul junto al cartel de Si los peces hablaran… y una ilustración del cuento en la Biblioteca de Arucas' },
      { src: '/assets/noticias/arucas-2018/1-equipo-biblioteca.webp', ancho: 1200, alto: 798, pie: 'con el equipo de la biblioteca', alt: 'Tres mujeres con diademas de algas, la Bella Azul y doña Paciencia posan junto al cartel de Si los peces hablaran… en la Biblioteca de Arucas' },
    ],
  },
  // Fotos de Museos del Cabildo (correo de Luz Fleitas, 30 jul 2025). Hay autorización para el
  // alumnado del CEIP Príncipe de Asturias (Sandra, 5 dic 2026). Originales en Drive › Prensa escrita.
  'oceanos-2025-museo-leon-y-castillo': {
    titulo: 'SLPH llena de mar la Casa-Museo',
    fotos: [
      { src: '/assets/noticias/leon-y-castillo-2025/2-patio-logo.webp', ancho: 1200, alto: 900, pie: 'dejando huella en cada visitante', alt: 'Patio de la Casa-Museo León y Castillo con una red cargada de botellas de plástico, el cartel de Si los peces hablaran… y los retratos de los hermanos León y Castillo' },
      { src: '/assets/noticias/leon-y-castillo-2025/4-peces-espada-recorte.webp', ancho: 960, alto: 1200, pie: 'los peces espada y la Bella Azul', alt: 'Dos peces espada con tutú negro y espada y la Bella Azul en escena, ante la pantalla y una pared de bloques de plástico' },
      { src: '/assets/noticias/leon-y-castillo-2025/5-actividad.webp', ancho: 900, alto: 1200, pie: 'Colorines pide estar atentos a la pantalla', alt: 'El alumnado sigue la representación, con la pantalla y los bloques de plástico al fondo' },
      { src: '/assets/noticias/leon-y-castillo-2025/6-retrato.webp', ancho: 900, alto: 1200, pie: 'junto a Fernando León y Castillo', alt: 'Retrato pintado de Fernando León y Castillo junto al cartel de Si los peces hablaran… y una papelera de reciclaje' },
    ],
  },
  // Permiso de Marta, la madre de Noa (confirmado por Sandra, 1 dic 2026)
  'radio-las-palmas-la-pequena-betta-2023': {
    titulo: 'detrás de los micrófonos',
    fotos: [
      { src: '/assets/noticias/noa-2023/2-noa-asuncion.webp', ancho: 1200, alto: 900, pie: 'Noa, con Asunción', alt: 'Noa, con los cascos puestos, abrazada por Asunción Benítez en la mesa del estudio de Radio Las Palmas' },
      { src: '/assets/noticias/noa-2023/3-las-tres-libro.webp', ancho: 900, alto: 1200, pie: 'y por fin llegó Sandra', alt: 'Asunción Benítez, Noa y Sandra Santa Cruz juntas en el estudio, con el cuento abierto' },
      { src: '/assets/noticias/noa-2023/4-abrazo.webp', ancho: 900, alto: 1200, pie: 'un abrazo a tres', alt: 'Asunción Benítez, Noa y Sandra Santa Cruz abrazadas en la mesa del estudio de Radio Las Palmas' },
      { src: '/assets/noticias/noa-2023/1-sandra-noa-asuncion.webp', ancho: 900, alto: 1200, pie: 'Sandra, Noa y Asunción', alt: 'Sandra Santa Cruz, Noa con el cuento en las manos y Asunción Benítez ante el panel de Radio Las Palmas' },
    ],
  },
};
