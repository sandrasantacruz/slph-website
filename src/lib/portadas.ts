/**
 * Portadas diseñadas para las entrevistas (1 dic 2026): sustituyen a la foto de
 * pulpo en la tarjeta y en la noticia, sin tocar el CMS. El nombre del archivo es
 * la dirección de la noticia (post.id). Fuente y generador:
 * ~/proyectos/slph-portadas-entrevistas (scripts/portada-entrevista.mjs).
 */
import type { ImageMetadata } from 'astro';
import type { Post } from './posts';
import titulares from '../assets/portadas-entrevistas/titulares.json';

const archivos = import.meta.glob<{ default: ImageMetadata }>('../assets/portadas-entrevistas/*.webp', { eager: true });
const porId = new Map(
  Object.entries(archivos).map(([ruta, mod]) => [ruta.split('/').at(-1)!.replace(/\.webp$/, ''), mod.default]),
);

const sinTexto = import.meta.glob<{ default: ImageMetadata }>('../assets/portadas-entrevistas/sin-texto/*.webp', { eager: true });

/** Versión sin texto para dentro de la página (Sandra, 2 ene 2027): el titular ya va debajo.
 *  En los listados y al compartir sigue la portada con texto. */
export const portadaSinTexto = (id: string): ImageMetadata | undefined =>
  sinTexto[`../assets/portadas-entrevistas/sin-texto/${id}.webp`]?.default;

export type Portada = {
  src: ImageMetadata | string;
  width?: number;
  height?: number;
  alt?: string;
  focalX?: number;
  focalY?: number;
};

/** La portada diseñada si existe; si no, la foto de pulpo. */
export function portadaDe(post: Post): Portada | undefined {
  const img = porId.get(post.id);
  if (!img) return post.data.cover;
  const titular = (titulares as Record<string, string>)[post.id];
  return { src: img, width: img.width, height: img.height, alt: titular ? `Portada: ${titular}` : post.data.title };
}
