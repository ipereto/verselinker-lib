import { BOOK_NAME_PATTERN, bookDataByName } from './bookLookup';
import { buildReference, type WrittenNumbers } from './reference';
import { foldText } from './text';
import type { Citation, Reference } from './types';
import { toUrl } from './url';

const NUMBER = '(\\d{1,3})';
const RANGE_DASH = '[-–]';
/**
 * Se busca sobre el texto plegado (minúsculas, sin acentos). Grupos: 1 numeral del libro,
 * 2 nombre, 3 capítulo, 4 versículo, 5 fin del rango, 6 versículo final.
 * La cita no puede pegarse a letras o números, ni seguir con otro ":n" o "-n" que no se
 * reconoció (así "Jn 3:16a" o "Jn 3:1600" no enlazan solo "Jn 3").
 * La coma pegada al capítulo también separa el versículo ("Jn 3,16"), pero solo si no hubo
 * antes ":" o "." (en "Jn 3:16,18" la coma abre una lista) y nunca tras el guion del rango
 * ("Jn 3:16-18,20" no es un cruce de capítulos). Con espacio tras la coma ("Sal 23, 24") el
 * número sigue siendo capítulo. Un capítulo sin versículo no puede seguir con ",n": así
 * "Jn 3,16a" no enlaza solo "Jn 3".
 */
const CITATION_SOURCE =
  '(?<![\\p{L}\\p{N}])' +
  `((?:[123]\\s*|(?:iii|ii|i)\\s+)?)(${BOOK_NAME_PATTERN})\\.?\\s*${NUMBER}` +
  `(?:[:.,]${NUMBER}|(?!,\\d))(?:${RANGE_DASH}${NUMBER}(?:[:.]${NUMBER})?)?` +
  `(?![\\p{L}\\p{N}]|[:.\\-–]\\d)`;

const toNumber = (digits: string | undefined): number | undefined =>
  digits === undefined ? undefined : Number(digits);

function numbersOf(match: RegExpExecArray): WrittenNumbers {
  return {
    c1: Number(match[3]),
    v1: toNumber(match[4]),
    n2: toNumber(match[5]),
    v2: toNumber(match[6]),
  };
}

function referenceOf(original: string, match: RegExpExecArray): Reference | null {
  const book = bookDataByName(original);
  return book === undefined ? null : buildReference(book.code, numbersOf(match));
}

/** Coincidencia en el texto original: posiciones, texto y si el nombre empieza en mayúscula. */
interface Candidate {
  start: number;
  end: number;
  bookText: string;
  startsUppercase: boolean;
  match: RegExpExecArray;
}

function* candidatesIn(text: string): Generator<Candidate> {
  const { folded, originalIndex } = foldText(text);
  const pattern = new RegExp(CITATION_SOURCE, 'gu');
  for (let match = pattern.exec(folded); match !== null; match = pattern.exec(folded)) {
    const at = (index: number): number => originalIndex[index] ?? text.length;
    const prefixLength = match[1]?.length ?? 0;
    const nameStart = at(match.index + prefixLength);
    const nameEnd = at(match.index + prefixLength + (match[2]?.length ?? 0));
    const firstLetter = text.charAt(nameStart);
    yield {
      start: at(match.index),
      end: at(match.index + match[0].length),
      bookText: text.slice(at(match.index), nameEnd),
      startsUppercase: firstLetter !== firstLetter.toLowerCase(),
      match,
    };
    // Si esta coincidencia no resulta ser una cita, se reintenta desde el carácter siguiente.
    pattern.lastIndex = match.index + 1;
  }
}

/**
 * Citas bíblicas del texto, en orden. Solo reconoce el libro si su nombre empieza en
 * mayúscula ("Jn 3:16", no "mi 2 hijos"). Lo que no es una cita válida (sin capítulo,
 * capítulo o versículo imposible, rango invertido) queda sin enlazar. No lanza errores.
 */
export function findCitations(text: string): Citation[] {
  const citations: Citation[] = [];
  let lastEnd = 0;
  for (const candidate of candidatesIn(text)) {
    if (candidate.start < lastEnd || !candidate.startsUppercase) continue;
    const reference = referenceOf(candidate.bookText, candidate.match);
    if (reference === null) continue;
    const { start, end } = candidate;
    citations.push({ reference, start, end, text: text.slice(start, end), url: toUrl(reference) });
    lastEnd = end;
  }
  return citations;
}

/**
 * Referencia de un texto que es solo una cita ("Juan 3:16", "1 Co 13:4-7", "Sal 23"), sin
 * importar mayúsculas. Devuelve `null` si el texto no es exactamente una cita válida.
 */
export function parseReference(text: string): Reference | null {
  const trimmed = text.trim();
  for (const candidate of candidatesIn(trimmed)) {
    if (candidate.start !== 0) return null;
    if (candidate.end !== trimmed.length) continue;
    const reference = referenceOf(candidate.bookText, candidate.match);
    if (reference !== null) return reference;
  }
  return null;
}
