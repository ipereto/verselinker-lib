export type BookCode =
  | 'GEN' | 'EXO' | 'LEV' | 'NUM' | 'DEU' | 'JOS' | 'JDG' | 'RUT' | '1SA' | '2SA'
  | '1KI' | '2KI' | '1CH' | '2CH' | 'EZR' | 'NEH' | 'EST' | 'JOB' | 'PSA' | 'PRO'
  | 'ECC' | 'SNG' | 'ISA' | 'JER' | 'LAM' | 'EZK' | 'DAN' | 'HOS' | 'JOL' | 'AMO'
  | 'OBA' | 'JON' | 'MIC' | 'NAM' | 'HAB' | 'ZEP' | 'HAG' | 'ZEC' | 'MAL'
  | 'MAT' | 'MRK' | 'LUK' | 'JHN' | 'ACT' | 'ROM' | '1CO' | '2CO' | 'GAL' | 'EPH'
  | 'PHP' | 'COL' | '1TH' | '2TH' | '1TI' | '2TI' | 'TIT' | 'PHM' | 'HEB' | 'JAS'
  | '1PE' | '2PE' | '1JN' | '2JN' | '3JN' | 'JUD' | 'REV';

export interface Reference {
  book: BookCode;
  chapter: number;
  verseStart?: number;
  verseEnd?: number;
  endChapter?: number;
}

export interface Citation {
  reference: Reference;
  start: number;
  end: number;
  text: string;
  url: string;
}

export type Segment = { type: 'text'; text: string } | { type: 'link'; text: string; url: string };

const NOT_IMPLEMENTED = 'sin implementar';

export function parseReference(_text: string): Reference | null {
  throw new Error(NOT_IMPLEMENTED);
}

export function toUrl(_ref: Reference): string {
  throw new Error(NOT_IMPLEMENTED);
}

export function findCitations(_text: string): Citation[] {
  throw new Error(NOT_IMPLEMENTED);
}

export function linkify(_text: string): Segment[] {
  throw new Error(NOT_IMPLEMENTED);
}

export function bookByName(_name: string): BookCode | null {
  throw new Error(NOT_IMPLEMENTED);
}
