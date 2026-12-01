/** Código USFM de 3 caracteres de cada uno de los 66 libros. */
export type BookCode =
  | 'GEN' | 'EXO' | 'LEV' | 'NUM' | 'DEU' | 'JOS' | 'JDG' | 'RUT' | '1SA' | '2SA'
  | '1KI' | '2KI' | '1CH' | '2CH' | 'EZR' | 'NEH' | 'EST' | 'JOB' | 'PSA' | 'PRO'
  | 'ECC' | 'SNG' | 'ISA' | 'JER' | 'LAM' | 'EZK' | 'DAN' | 'HOS' | 'JOL' | 'AMO'
  | 'OBA' | 'JON' | 'MIC' | 'NAM' | 'HAB' | 'ZEP' | 'HAG' | 'ZEC' | 'MAL'
  | 'MAT' | 'MRK' | 'LUK' | 'JHN' | 'ACT' | 'ROM' | '1CO' | '2CO' | 'GAL' | 'EPH'
  | 'PHP' | 'COL' | '1TH' | '2TH' | '1TI' | '2TI' | 'TIT' | 'PHM' | 'HEB' | 'JAS'
  | '1PE' | '2PE' | '1JN' | '2JN' | '3JN' | 'JUD' | 'REV';

/**
 * Referencia bíblica ya validada. Sin `verseStart` es un capítulo entero (o un rango de
 * capítulos hasta `endChapter`). `endChapter` solo aparece si el rango cruza capítulos.
 */
export interface Reference {
  book: BookCode;
  chapter: number;
  verseStart?: number;
  verseEnd?: number;
  endChapter?: number;
}

/** Cita encontrada en un texto: `text` es `texto.slice(start, end)`. */
export interface Citation {
  reference: Reference;
  start: number;
  end: number;
  text: string;
  url: string;
}

/** Trozo de texto: texto normal o una cita con su enlace. */
export type Segment = { type: 'text'; text: string } | { type: 'link'; text: string; url: string };
