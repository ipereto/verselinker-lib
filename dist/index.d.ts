export type BookCode = 'GEN' | 'EXO' | 'LEV' | 'NUM' | 'DEU' | 'JOS' | 'JDG' | 'RUT' | '1SA' | '2SA' | '1KI' | '2KI' | '1CH' | '2CH' | 'EZR' | 'NEH' | 'EST' | 'JOB' | 'PSA' | 'PRO' | 'ECC' | 'SNG' | 'ISA' | 'JER' | 'LAM' | 'EZK' | 'DAN' | 'HOS' | 'JOL' | 'AMO' | 'OBA' | 'JON' | 'MIC' | 'NAM' | 'HAB' | 'ZEP' | 'HAG' | 'ZEC' | 'MAL' | 'MAT' | 'MRK' | 'LUK' | 'JHN' | 'ACT' | 'ROM' | '1CO' | '2CO' | 'GAL' | 'EPH' | 'PHP' | 'COL' | '1TH' | '2TH' | '1TI' | '2TI' | 'TIT' | 'PHM' | 'HEB' | 'JAS' | '1PE' | '2PE' | '1JN' | '2JN' | '3JN' | 'JUD' | 'REV';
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
export type Segment = {
  type: 'text';
  text: string;
} | {
  type: 'link';
  text: string;
  url: string;
};
export declare function parseReference(_text: string): Reference | null;
export declare function toUrl(_ref: Reference): string;
export declare function findCitations(_text: string): Citation[];
export declare function linkify(_text: string): Segment[];
export declare function bookByName(_name: string): BookCode | null;