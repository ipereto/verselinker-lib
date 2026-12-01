import { describe, expect, it } from 'vitest';
import { bookByName, type BookCode } from '../index';

describe('C3: reconocer el libro', () => {
  const cases: Array<[string, BookCode]> = [
    // variantes de 1 Corintios: pegado, con espacio, nombre completo, romano, con punto
    ['1Co', '1CO'], ['1 Co', '1CO'], ['1 Corintios', '1CO'], ['I Corintios', '1CO'],
    ['1 Cor.', '1CO'], ['1 CORINTIOS', '1CO'], ['II Corintios', '2CO'], ['III Juan', '3JN'],
    // acentos y puntos opcionales
    ['Éx.', 'EXO'], ['Ex', 'EXO'], ['Éxodo', 'EXO'], ['Exodo', 'EXO'], ['Sal.', 'PSA'],
    ['Salmos', 'PSA'], ['Juan', 'JHN'], ['Gn', 'GEN'],
  ];
  it.each(cases)('"%s" resuelve a %s', (name, code) => {
    expect(bookByName(name)).toBe(code);
  });

  // Ambigüedades: cada una resuelve a su libro
  const ambiguous: Array<[string, BookCode]> = [
    ['Jn', 'JHN'], ['Jon', 'JON'], ['Jud', 'JUD'], ['Jue', 'JDG'], ['Fil', 'PHP'],
    ['Flm', 'PHM'], ['Sal', 'PSA'], ['Pr', 'PRO'], ['Is', 'ISA'], ['Ez', 'EZK'],
    ['Hch', 'ACT'], ['Stg', 'JAS'], ['Ap', 'REV'],
  ];
  it.each(ambiguous)('ambigüedad: "%s" resuelve a %s', (name, code) => {
    expect(bookByName(name)).toBe(code);
  });

  it('devuelve null para nombres que no son libros', () => {
    expect(bookByName('Juana')).toBeNull();
    expect(bookByName('hola')).toBeNull();
    expect(bookByName('')).toBeNull();
  });
});
