import { chapterCount } from './bookLookup';
import type { BookCode, Reference } from './types';

/** Ningún capítulo de la Biblia pasa de 176 versículos (Salmo 119). */
export const MAX_VERSE = 176;

/** Números de una cita tal como se escribieron: "c1:v1-n2:v2" (los últimos son opcionales). */
export interface WrittenNumbers {
  c1: number;
  v1?: number;
  n2?: number;
  v2?: number;
}

/**
 * En un libro de un solo capítulo, "Jud 3" o "Jud 3-5" son versículos del capítulo 1.
 */
function asSingleChapter(numbers: WrittenNumbers): WrittenNumbers {
  if (numbers.v1 !== undefined) return numbers;
  return { c1: 1, v1: numbers.c1, n2: numbers.n2, v2: numbers.v2 };
}

/** Pasa los números escritos a una referencia, sin validar todavía. */
function toRawReference(book: BookCode, numbers: WrittenNumbers): Reference | null {
  const { c1, v1, n2, v2 } = chapterCount(book) === 1 ? asSingleChapter(numbers) : numbers;
  if (v1 === undefined) {
    if (v2 !== undefined) return null;
    return n2 === undefined || n2 === c1 ? { book, chapter: c1 } : { book, chapter: c1, endChapter: n2 };
  }
  if (n2 === undefined) return { book, chapter: c1, verseStart: v1 };
  if (v2 === undefined || n2 === c1) return withVerseEnd({ book, chapter: c1, verseStart: v1 }, v2 ?? n2);
  return { book, chapter: c1, verseStart: v1, endChapter: n2, verseEnd: v2 };
}

/** Un rango de un solo versículo ("Jn 3:16-16") queda como ese versículo. */
function withVerseEnd(ref: Reference, verseEnd: number): Reference {
  return verseEnd === ref.verseStart ? ref : { ...ref, verseEnd };
}

const isVerse = (value: number | undefined): boolean =>
  value === undefined || (Number.isInteger(value) && value >= 1 && value <= MAX_VERSE);

function hasValidChapters(ref: Reference): boolean {
  const max = chapterCount(ref.book);
  const isChapter = (value: number): boolean => Number.isInteger(value) && value >= 1 && value <= max;
  if (!isChapter(ref.chapter)) return false;
  return ref.endChapter === undefined || (isChapter(ref.endChapter) && ref.endChapter > ref.chapter);
}

function hasValidVerses(ref: Reference): boolean {
  if (!isVerse(ref.verseStart) || !isVerse(ref.verseEnd)) return false;
  if (ref.endChapter !== undefined) return (ref.verseStart === undefined) === (ref.verseEnd === undefined);
  if (ref.verseEnd === undefined) return true;
  return ref.verseStart !== undefined && ref.verseEnd >= ref.verseStart;
}

/**
 * Indica si la referencia existe: libro conocido, capítulos dentro del libro, versículos
 * entre 1 y 176 y rangos en orden.
 */
export function isValidReference(ref: Reference): boolean {
  return chapterCount(ref.book) > 0 && hasValidChapters(ref) && hasValidVerses(ref);
}

/** Referencia validada a partir de los números escritos, o `null` si no existe. */
export function buildReference(book: BookCode, numbers: WrittenNumbers): Reference | null {
  const ref = toRawReference(book, numbers);
  return ref !== null && isValidReference(ref) ? ref : null;
}
