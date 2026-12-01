import { isValidReference } from './reference';
import type { Reference } from './types';

const BASE_URL = 'https://www.tbsonlinebible.com/#es_';

function versesOf(ref: Reference): number[] {
  if (ref.verseStart === undefined) return [];
  // Un rango que cruza capítulos enlaza solo su primer versículo (decisión de enlace aprobada).
  if (ref.verseEnd === undefined || ref.endChapter !== undefined) return [ref.verseStart];
  const verses: number[] = [];
  for (let verse = ref.verseStart; verse <= ref.verseEnd; verse += 1) verses.push(verse);
  return verses;
}

/**
 * Enlace a la RV-SBT: `https://www.tbsonlinebible.com/#es_<LIBRO>_<cap>[_<v1>,<v2>…]`.
 * Un capítulo entero (o un rango de capítulos) enlaza solo el primer capítulo.
 * @throws Error si la referencia no existe (capítulo fuera del libro, versículo 0, rango invertido).
 */
export function toUrl(ref: Reference): string {
  if (!isValidReference(ref)) {
    throw new Error(
      `La referencia ${JSON.stringify(ref)} no existe: revisa el libro, el capítulo y los versículos.`,
    );
  }
  const verses = versesOf(ref);
  const tail = verses.length === 0 ? '' : `_${verses.join(',')}`;
  return `${BASE_URL}${ref.book}_${ref.chapter}${tail}`;
}
