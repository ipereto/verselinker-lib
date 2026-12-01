import { BOOKS, type BookData } from './books';
import { foldChars } from './text';
import type { BookCode } from './types';

const ROMAN_PREFIX = /^(iii|ii|i)\s+/;
const ROMAN_TO_DIGIT: Readonly<Record<string, string>> = { i: '1', ii: '2', iii: '3' };

/** Clave de búsqueda: "1 Cor." → "1cor", "I Corintios" → "1corintios", "Éx." → "ex". */
function lookupKey(name: string): string {
  return foldChars(name)
    .trim()
    .replace(ROMAN_PREFIX, (_match, roman: string) => ROMAN_TO_DIGIT[roman] ?? roman)
    .replace(/[.\s]/g, '');
}

/** Claves de un libro: sus `aliases` (que ya incluyen el nombre sin número) con el número antepuesto. */
function keysOf(book: BookData): string[] {
  const prefix = book.number === undefined ? '' : String(book.number);
  return book.aliases.map((alias) => prefix + lookupKey(alias));
}

const BOOK_BY_KEY: ReadonlyMap<string, BookData> = new Map(
  BOOKS.flatMap((book) => keysOf(book).map((key) => [key, book] as const)),
);

/** Datos del libro por su nombre o abreviatura; `undefined` si no es un libro. */
export function bookDataByName(name: string): BookData | undefined {
  return BOOK_BY_KEY.get(lookupKey(name));
}

/**
 * Código USFM del libro a partir de su nombre o abreviatura en español, sin importar
 * mayúsculas, acentos, puntos ni espacios; acepta numerales arábigos o romanos ("1Co",
 * "I Corintios"). Devuelve `null` si el nombre no es un libro. No lanza errores.
 */
export function bookByName(name: string): BookCode | null {
  return bookDataByName(name)?.code ?? null;
}

const CHAPTERS_BY_CODE: ReadonlyMap<BookCode, number> = new Map(
  BOOKS.map((book) => [book.code, book.chapters] as const),
);

/** Número de capítulos del libro. */
export function chapterCount(code: BookCode): number {
  return CHAPTERS_BY_CODE.get(code) ?? 0;
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Alternativa de regex con todos los nombres plegados, del más largo al más corto. */
export const BOOK_NAME_PATTERN: string = [
  ...new Set(BOOKS.flatMap((book) => book.aliases)),
]
  .map((alias) => foldChars(alias))
  .sort((a, b) => b.length - a.length)
  .map((alias) => escapeRegExp(alias).replace(/\s+/g, '\\s+'))
  .join('|');
