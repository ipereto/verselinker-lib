import { describe, expect, it } from 'vitest';
import { bookByName, findCitations, linkify, parseReference, toUrl } from '../index';

const B = 'https://www.tbsonlinebible.com/#es_';
const urlsOf = (text: string) => findCitations(text).map((c) => c.url);
const textsOf = (text: string) => findCitations(text).map((c) => c.text);

describe('C1: cita con versículo o rango', () => {
  it('parseReference de un versículo', () => {
    expect(parseReference('Juan 3:16')).toEqual({ book: 'JHN', chapter: 3, verseStart: 16 });
  });
  it('parseReference de un rango en el capítulo', () => {
    expect(parseReference('1 Co 13:4-7')).toEqual({
      book: '1CO', chapter: 13, verseStart: 4, verseEnd: 7,
    });
  });
  it('parseReference devuelve null si no es una cita', () => {
    expect(parseReference('hola mundo')).toBeNull();
  });

  const urls: Array<[string, string]> = [
    ['Juan 3:16', 'JHN_3_16'],
    ['1 Co 13:4-7', '1CO_13_4,5,6,7'],
  ];
  it.each(urls)('findCitations de "%s" da el enlace %s', (text, tail) => {
    expect(urlsOf(text)).toEqual([B + tail]);
  });

  it('da posición y texto de la cita dentro de la frase', () => {
    const text = 'Lee Juan 3:16 hoy';
    expect(findCitations(text)).toEqual([
      {
        reference: { book: 'JHN', chapter: 3, verseStart: 16 },
        start: 4, end: 13, text: 'Juan 3:16', url: `${B}JHN_3_16`,
      },
    ]);
  });

  it('acepta ":" y "." entre capítulo y versículo, y "-" o "–" en el rango', () => {
    expect(urlsOf('Jn 3.16')).toEqual([`${B}JHN_3_16`]);
    expect(urlsOf('Jn 3:16-18')).toEqual([`${B}JHN_3_16,17,18`]);
    expect(urlsOf('Jn 3:16–18')).toEqual([`${B}JHN_3_16,17,18`]);
  });

  it('toUrl arma el enlace desde una referencia', () => {
    expect(toUrl({ book: 'JHN', chapter: 3, verseStart: 16 })).toBe(`${B}JHN_3_16`);
    expect(toUrl({ book: '1CO', chapter: 13, verseStart: 4, verseEnd: 7 })).toBe(`${B}1CO_13_4,5,6,7`);
  });

  it('con varias citas las devuelve ordenadas y con posiciones correctas', () => {
    const text = 'Primero Ro 8:1; luego Jn 3:16 y (1 Co 13:4-7).';
    const found = findCitations(text);
    expect(found.map((c) => c.text)).toEqual(['Ro 8:1', 'Jn 3:16', '1 Co 13:4-7']);
    for (const c of found) expect(text.slice(c.start, c.end)).toBe(c.text);
    expect(found.map((c) => c.start)).toEqual([...found.map((c) => c.start)].sort((a, b) => a - b));
  });

  it('"Jn 3:16; Ro 8:1" da dos citas', () => {
    expect(textsOf('Jn 3:16; Ro 8:1')).toEqual(['Jn 3:16', 'Ro 8:1']);
  });

  it('la puntuación final no entra en la cita', () => {
    expect(textsOf('(Jn 3:16).')).toEqual(['Jn 3:16']);
    expect(textsOf('Como dice Jn 3:16.')).toEqual(['Jn 3:16']);
  });

  it('en una lista con comas solo enlaza el primer rango', () => {
    expect(textsOf('Jn 3:16,18')).toEqual(['Jn 3:16']);
  });

  it('la coma pegada al capítulo separa el versículo ("Jn 3,16")', () => {
    expect(parseReference('Jn 3,16')).toEqual({ book: 'JHN', chapter: 3, verseStart: 16 });
    expect(urlsOf('Lee Jn 3,16 hoy')).toEqual([`${B}JHN_3_16`]);
    expect(urlsOf('Jn 3,16-18')).toEqual([`${B}JHN_3_16,17,18`]);
    expect(textsOf('Jn 3,16-18.')).toEqual(['Jn 3,16-18']);
  });

  it('tras ":" o "." la coma sigue abriendo una lista y no un versículo', () => {
    expect(textsOf('Jn 3.16,18')).toEqual(['Jn 3.16']);
    expect(textsOf('Jn 3,16,18')).toEqual(['Jn 3,16']);
    expect(textsOf('Jn 3:16-18,20')).toEqual(['Jn 3:16-18']);
  });

  it('con espacio tras la coma el número sigue siendo capítulo ("Sal 23, 24")', () => {
    expect(urlsOf('Sal 23, 24')).toEqual([`${B}PSA_23`]);
    expect(urlsOf('Jn 3, 16')).toEqual([`${B}JHN_3`]);
  });

  it('"Jn 3,16a" y "Jn 3,1600" no enlazan solo el capítulo', () => {
    expect(findCitations('Jn 3,16a')).toEqual([]);
    expect(findCitations('Jn 3,1600')).toEqual([]);
  });

  it('texto sin citas da una lista vacía', () => {
    expect(findCitations('Sin citas aquí.')).toEqual([]);
    expect(findCitations('')).toEqual([]);
  });
});

describe('C2: capítulo entero, cruce de capítulos y libro de un capítulo', () => {
  it('capítulo entero enlaza sin versículo', () => {
    expect(parseReference('Sal 23')).toEqual({ book: 'PSA', chapter: 23 });
    expect(urlsOf('Sal 23')).toEqual([`${B}PSA_23`]);
  });

  it('rango entre capítulos enlaza solo el primer versículo y conserva el texto', () => {
    expect(parseReference('Gn 1:1-2:3')).toEqual({
      book: 'GEN', chapter: 1, verseStart: 1, endChapter: 2, verseEnd: 3,
    });
    const found = findCitations('Lee Gn 1:1-2:3 hoy');
    expect(found).toHaveLength(1);
    expect(found[0]?.text).toBe('Gn 1:1-2:3');
    expect(found[0]?.url).toBe(`${B}GEN_1_1`);
  });

  it('libro de un capítulo: el número solo es versículo', () => {
    expect(urlsOf('Jud 3')).toEqual([`${B}JUD_1_3`]);
    expect(urlsOf('Jud 1:3')).toEqual([`${B}JUD_1_3`]);
    expect(urlsOf('Jud 3-5')).toEqual([`${B}JUD_1_3,4,5`]);
    expect(urlsOf('Jud 1,3')).toEqual([`${B}JUD_1_3`]);
  });

  it.each([['Abd 5', 'OBA_1_5'], ['Flm 4', 'PHM_1_4'], ['2 Jn 5', '2JN_1_5'], ['3 Jn 4', '3JN_1_4']])(
    'libro de un capítulo "%s" enlaza %s', (text, tail) => {
      expect(urlsOf(text)).toEqual([B + tail]);
    },
  );

  it('un libro de varios capítulos mantiene el número como capítulo', () => {
    expect(urlsOf('Jn 3')).toEqual([`${B}JHN_3`]);
  });
});

describe('C3: nombres en el texto', () => {
  it('reconoce variantes de escritura como el mismo libro', () => {
    const variants = ['1Co 13:4', '1 Co 13:4', '1 Corintios 13:4', 'I Corintios 13:4', '1 Cor. 13:4'];
    for (const v of variants) expect(urlsOf(v), v).toEqual([`${B}1CO_13_4`]);
    for (const v of ['Éx. 3:14', 'Ex 3:14', 'Éxodo 3:14']) expect(urlsOf(v), v).toEqual([`${B}EXO_3_14`]);
  });

  it('resuelve las ambigüedades a su libro dentro del texto', () => {
    const cases: Array<[string, string]> = [
      ['Jn 1:1', 'JHN'], ['Jon 1:1', 'JON'], ['Jud 1:1', 'JUD'], ['Jue 1:1', 'JDG'],
      ['Fil 1:1', 'PHP'], ['Flm 1:1', 'PHM'],
    ];
    for (const [text, code] of cases) expect(urlsOf(text), text).toEqual([`${B}${code}_1_1`]);
  });

  it('respeta el límite de palabra', () => {
    expect(findCitations('Juana 3')).toEqual([]);
    expect(findCitations('Majn 3:16')).toEqual([]);
  });
});

describe('C4: sin enlace cuando no hay cita válida', () => {
  it('sin capítulo no hay cita', () => {
    expect(findCitations('el libro de Job dice')).toEqual([]);
    expect(findCitations('Am')).toEqual([]);
    expect(findCitations('Is')).toEqual([]);
  });

  it('capítulo o versículo cero no se enlaza', () => {
    expect(findCitations('Jn 0:5')).toEqual([]);
    expect(findCitations('Jn 3:0')).toEqual([]);
    expect(parseReference('Jn 0')).toBeNull();
  });

  it('rango invertido no se enlaza', () => {
    expect(findCitations('Jn 3:18-16')).toEqual([]);
    expect(parseReference('Jn 3:18-16')).toBeNull();
  });

  it('capítulo mayor al máximo del libro no se enlaza, pero el máximo sí', () => {
    expect(findCitations('Sal 151')).toEqual([]);
    expect(findCitations('Jn 22')).toEqual([]);
    expect(urlsOf('Sal 150')).toEqual([`${B}PSA_150`]);
    expect(urlsOf('Jn 21')).toEqual([`${B}JHN_21`]);
  });
});

describe('linkify (C1)', () => {
  it('separa texto y enlaces en orden', () => {
    expect(linkify('Lee Jn 3:16; Ro 8:1 hoy.')).toEqual([
      { type: 'text', text: 'Lee ' },
      { type: 'link', text: 'Jn 3:16', url: `${B}JHN_3_16` },
      { type: 'text', text: '; ' },
      { type: 'link', text: 'Ro 8:1', url: `${B}ROM_8_1` },
      { type: 'text', text: ' hoy.' },
    ]);
  });

  it('concatenar los segmentos reconstruye el texto original', () => {
    const inputs = ['', 'Sin citas', '(Jn 3:16).', 'Gn 1:1-2:3 y Jud 3', 'Jn 3:18-16 y Juana 3', 'Jn 3:16,18'];
    for (const input of inputs) {
      expect(linkify(input).map((s) => s.text).join(''), input).toBe(input);
    }
  });
});

describe('reglas aprobadas durante la construcción', () => {
  it('en el texto el libro solo se reconoce con mayúscula inicial (C4)', () => {
    expect(findCitations('mi 2 hijos')).toEqual([]);
    expect(findCitations('he 3 veces')).toEqual([]);
    expect(urlsOf('Mi 5:2')).toEqual([`${B}MIC_5_2`]);
  });

  it('parseReference y bookByName aceptan minúsculas (C3)', () => {
    expect(bookByName('juan')).toBe('JHN');
    expect(parseReference('jn 3:16')).toEqual({ book: 'JHN', chapter: 3, verseStart: 16 });
  });

  it('un versículo mayor que 176 no se enlaza, pero 176 sí (C4)', () => {
    expect(findCitations('Sal 119:177')).toEqual([]);
    expect(findCitations('Jn 3:1-177')).toEqual([]);
    expect(urlsOf('Sal 119:176')).toEqual([`${B}PSA_119_176`]);
  });

  it('"Sal 23-24" enlaza solo el capítulo 23 (C2)', () => {
    expect(urlsOf('Sal 23-24')).toEqual([`${B}PSA_23`]);
  });

  it('al inicio de una oración un nombre con mayúscula sí se enlaza ("He 3 veces")', () => {
    expect(urlsOf('He 3 veces')).toEqual([`${B}HEB_3`]);
  });

  it('un versículo de más de tres cifras no se enlaza ("Jn 3:1600")', () => {
    expect(findCitations('Jn 3:1600')).toEqual([]);
  });

  it('un rango de un solo versículo queda como ese versículo ("Jn 3:16-16")', () => {
    expect(urlsOf('Jn 3:16-16')).toEqual([`${B}JHN_3_16`]);
  });

  it.each([['Éxodo'], ['Éxodo'.normalize('NFD')]])('da start, end y text con "%s"', (name) => {
    const found = findCitations(`Lee ${name} 3:14`);
    expect(found).toHaveLength(1);
    expect(found[0]).toMatchObject({ start: 4, end: 4 + name.length + 5, text: `${name} 3:14` });
  });

  it('toUrl lanza error con referencias incoherentes', () => {
    expect(() => toUrl({ book: 'JHN', chapter: 3, endChapter: 4, verseEnd: 5 })).toThrow();
    expect(() => toUrl({ book: 'JHN', chapter: 3, verseStart: 5, endChapter: 4 })).toThrow();
  });

  it('toUrl acepta un capítulo sin versículos que cruza capítulos ("Sal 23-24")', () => {
    expect(() => toUrl({ book: 'PSA', chapter: 23, endChapter: 24 })).not.toThrow();
  });

  it('"Jn 3:16a" no se enlaza (C4)', () => {
    expect(findCitations('Jn 3:16a')).toEqual([]);
  });

  it('en "3 Juan 3:16" se enlaza "Juan 3:16" (C1)', () => {
    expect(urlsOf('3 Juan 3:16')).toEqual([`${B}JHN_3_16`]);
    expect(textsOf('3 Juan 3:16')).toEqual(['Juan 3:16']);
  });
});
