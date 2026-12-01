/**
 * Fotos «detrás de los micrófonos» al final de algunas noticias (Sandra, 1 dic 2026).
 * Van en la web, no en pulpo. La clave es la dirección de la noticia (post.id).
 * Solo con permiso de las personas que salen (en menores, de su familia).
 */
export type FotoNoticia = { src: string; alt: string; pie: string; ancho: number; alto: number };
export type GaleriaNoticia = { titulo: string; fotos: FotoNoticia[] };

export const FOTOS_NOTICIAS: Record<string, GaleriaNoticia> = {
  // Permiso de Marta, la madre de Noa (confirmado por Sandra, 1 dic 2026)
  'radio-las-palmas-la-pequena-betta-2023': {
    titulo: 'detrás de los micrófonos',
    fotos: [
      { src: '/assets/noticias/noa-2023/1-sandra-noa-asuncion.webp', ancho: 900, alto: 1200, pie: 'Sandra, Noa y Asunción', alt: 'Sandra Santa Cruz, Noa con el cuento en las manos y Asunción Benítez ante el panel de Radio Las Palmas' },
      { src: '/assets/noticias/noa-2023/2-noa-asuncion.webp', ancho: 1200, alto: 900, pie: 'Noa, con Asunción', alt: 'Noa, con los cascos puestos, abrazada por Asunción Benítez en la mesa del estudio de Radio Las Palmas' },
      { src: '/assets/noticias/noa-2023/3-las-tres-libro.webp', ancho: 900, alto: 1200, pie: 'y por fin llegó Sandra', alt: 'Asunción Benítez, Noa y Sandra Santa Cruz juntas en el estudio, con el cuento abierto' },
      { src: '/assets/noticias/noa-2023/4-abrazo.webp', ancho: 900, alto: 1200, pie: 'un abrazo a tres', alt: 'Asunción Benítez, Noa y Sandra Santa Cruz abrazadas en la mesa del estudio de Radio Las Palmas' },
    ],
  },
};
