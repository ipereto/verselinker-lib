/** Código USFM de 3 caracteres de cada uno de los 66 libros. */
type BookCode = 'GEN' | 'EXO' | 'LEV' | 'NUM' | 'DEU' | 'JOS' | 'JDG' | 'RUT' | '1SA' | '2SA' | '1KI' | '2KI' | '1CH' | '2CH' | 'EZR' | 'NEH' | 'EST' | 'JOB' | 'PSA' | 'PRO' | 'ECC' | 'SNG' | 'ISA' | 'JER' | 'LAM' | 'EZK' | 'DAN' | 'HOS' | 'JOL' | 'AMO' | 'OBA' | 'JON' | 'MIC' | 'NAM' | 'HAB' | 'ZEP' | 'HAG' | 'ZEC' | 'MAL' | 'MAT' | 'MRK' | 'LUK' | 'JHN' | 'ACT' | 'ROM' | '1CO' | '2CO' | 'GAL' | 'EPH' | 'PHP' | 'COL' | '1TH' | '2TH' | '1TI' | '2TI' | 'TIT' | 'PHM' | 'HEB' | 'JAS' | '1PE' | '2PE' | '1JN' | '2JN' | '3JN' | 'JUD' | 'REV';
/**
 * Referencia bíblica ya validada. Sin `verseStart` es un capítulo entero (o un rango de
 * capítulos hasta `endChapter`). `endChapter` solo aparece si el rango cruza capítulos.
 */
interface Reference {
  book: BookCode;
  chapter: number;
  verseStart?: number;
  verseEnd?: number;
  endChapter?: number;
}
/** Cita encontrada en un texto: `text` es `texto.slice(start, end)`. */
interface Citation {
  reference: Reference;
  start: number;
  end: number;
  text: string;
  url: string;
}
/** Trozo de texto: texto normal o una cita con su enlace. */
type Segment = {
  type: 'text';
  text: string;
} | {
  type: 'link';
  text: string;
  url: string;
};
/**
 * Código USFM del libro a partir de su nombre o abreviatura en español, sin importar
 * mayúsculas, acentos, puntos ni espacios; acepta numerales arábigos o romanos ("1Co",
 * "I Corintios"). Devuelve `null` si el nombre no es un libro. No lanza errores.
 */
export declare function bookByName(name: string): BookCode | null;
/**
 * Citas bíblicas del texto, en orden. Solo reconoce el libro si su nombre empieza en
 * mayúscula ("Jn 3:16", no "mi 2 hijos"). Lo que no es una cita válida (sin capítulo,
 * capítulo o versículo imposible, rango invertido) queda sin enlazar. No lanza errores.
 */
export declare function findCitations(text: string): Citation[];
/**
 * Referencia de un texto que es solo una cita ("Juan 3:16", "1 Co 13:4-7", "Sal 23"), sin
 * importar mayúsculas. Devuelve `null` si el texto no es exactamente una cita válida.
 */
export declare function parseReference(text: string): Reference | null;
/**
 * Parte el texto en segmentos de texto y de enlace, en orden. Unir los `text` de todos los
 * segmentos devuelve el texto original. No lanza errores.
 */
export declare function linkify(text: string): Segment[];
/**
 * Enlace a la RV-SBT: `https://www.tbsonlinebible.com/#es_<LIBRO>_<cap>[_<v1>,<v2>…]`.
 * Un capítulo entero (o un rango de capítulos) enlaza solo el primer capítulo.
 * @throws Error si la referencia no existe (capítulo fuera del libro, versículo 0, rango invertido).
 */
export declare function toUrl(ref: Reference): string;
export type { BookCode, Citation, Reference, Segment };