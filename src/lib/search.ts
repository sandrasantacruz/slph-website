/**
 * Normalisierung für die Suche: Kleinschreibung und Akzente weg, damit
 * „oceanos" auch „Océanos" findet und Satzzeichen nicht stören. Wird beim Build für den Index und im
 * Browser für die Eingabe benutzt — beide Seiten müssen identisch normalisieren.
 */
export function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    // Satzzeichen weg (¡ ! ¿ ? Anführungszeichen …): „del musical al cuento"
    // soll „¡Del musical al cuento!" genauso finden.
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
