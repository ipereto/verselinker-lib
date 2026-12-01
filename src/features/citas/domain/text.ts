const COMBINING_MARKS = /\p{M}/gu;

/** Minúsculas y sin acentos: "Éxodo" → "exodo". */
export function foldChars(text: string): string {
  return text.normalize('NFD').replace(COMBINING_MARKS, '').toLowerCase();
}

/**
 * Texto plegado (minúsculas, sin acentos) y, para cada posición del plegado, su posición en el
 * original. Así se busca sin importar acentos y se devuelven posiciones del texto real.
 */
export interface FoldedText {
  folded: string;
  originalIndex: readonly number[];
}

export function foldText(text: string): FoldedText {
  let folded = '';
  const originalIndex: number[] = [];
  let position = 0;
  for (const char of text) {
    const piece = foldChars(char);
    folded += piece;
    for (let i = 0; i < piece.length; i += 1) originalIndex.push(position);
    position += char.length;
  }
  originalIndex.push(text.length);
  return { folded, originalIndex };
}
