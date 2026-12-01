import { describe, expect, it } from 'vitest';
import * as api from '../index';

describe('API pública', () => {
  it.each(['bookByName', 'findCitations', 'linkify', 'parseReference', 'toUrl'])(
    'exporta la función %s',
    (name) => {
      expect(typeof (api as Record<string, unknown>)[name]).toBe('function');
    },
  );
});
