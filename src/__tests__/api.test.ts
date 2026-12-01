import { describe, expect, it } from 'vitest';
import * as api from '../index';

describe('API pública', () => {
  it('src/index.ts se importa como módulo', () => {
    expect(api).toBeTypeOf('object');
  });
});
