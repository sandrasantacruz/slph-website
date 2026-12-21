/**
 * Normalisierung für die Suche: Kleinschreibung und Akzente weg, damit
 * „oceanos" auch „Océanos" findet und Satzzeichen nicht stören. Wird beim Build für den Index und im
 * Browser für die Eingabe benutzt — beide Seiten müssen identisch normalisieren.
 */
export function normalize(value: string): string {
  return value
    // Ordinales: „2.ª“, „2ª“ und „2a“ sollen dasselbe finden (Sandra, 21 dic 2026).
    .replace(/(\d)\s*\.?\s*ª/g, '$1a')
    .replace(/(\d)\s*\.?\s*º/g, '$1o')
    .replace(/ª/g, 'a')
    .replace(/º/g, 'o')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    // Satzzeichen weg (¡ ! ¿ ? Anführungszeichen …): „del musical al cuento"
    // soll „¡Del musical al cuento!" genauso finden.
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
