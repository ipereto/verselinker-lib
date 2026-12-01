import { findCitations } from './citations';
import type { Segment } from './types';

/**
 * Parte el texto en segmentos de texto y de enlace, en orden. Unir los `text` de todos los
 * segmentos devuelve el texto original. No lanza errores.
 */
export function linkify(text: string): Segment[] {
  const segments: Segment[] = [];
  let position = 0;
  for (const citation of findCitations(text)) {
    if (citation.start > position) segments.push({ type: 'text', text: text.slice(position, citation.start) });
    segments.push({ type: 'link', text: citation.text, url: citation.url });
    position = citation.end;
  }
  if (position < text.length) segments.push({ type: 'text', text: text.slice(position) });
  return segments;
}
