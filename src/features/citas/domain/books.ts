import type { BookCode } from './types';

/**
 * Datos de un libro. En los libros numerados (1 Samuel, 2 Corintios…) `aliases` va sin el
 * número: `number` se antepone al buscar ("1 Co", "1Co", "I Corintios").
 * Capítulos según la numeración de la Reina-Valera (Joel 3, Malaquías 4).
 */
export interface BookData {
  code: BookCode;
  name: string;
  chapters: number;
  number?: 1 | 2 | 3;
  aliases: readonly string[];
}

const SAMUEL = ['Samuel', 'Sam', 'Sa', 'Sm', 'S'];
const KINGS = ['Reyes', 'Rey', 'Re', 'R'];
const CHRONICLES = ['Crónicas', 'Crón', 'Cro', 'Cr'];
const CORINTHIANS = ['Corintios', 'Cor', 'Co'];
const THESSALONIANS = ['Tesalonicenses', 'Tes', 'Ts'];
const TIMOTHY = ['Timoteo', 'Tim', 'Ti'];
const PETER = ['Pedro', 'Ped', 'Pe', 'P'];
const JOHN = ['Juan', 'Jn'];

export const BOOKS: readonly BookData[] = [
  { code: 'GEN', name: 'Génesis', chapters: 50, aliases: ['Génesis', 'Gén', 'Gn', 'Ge'] },
  { code: 'EXO', name: 'Éxodo', chapters: 40, aliases: ['Éxodo', 'Éx', 'Exo'] },
  { code: 'LEV', name: 'Levítico', chapters: 27, aliases: ['Levítico', 'Lev', 'Lv'] },
  { code: 'NUM', name: 'Números', chapters: 36, aliases: ['Números', 'Núm', 'Nm', 'Nu'] },
  { code: 'DEU', name: 'Deuteronomio', chapters: 34, aliases: ['Deuteronomio', 'Deut', 'Dt'] },
  { code: 'JOS', name: 'Josué', chapters: 24, aliases: ['Josué', 'Jos'] },
  { code: 'JDG', name: 'Jueces', chapters: 21, aliases: ['Jueces', 'Jue', 'Jc'] },
  { code: 'RUT', name: 'Rut', chapters: 4, aliases: ['Rut', 'Rt'] },
  { code: '1SA', name: '1 Samuel', chapters: 31, number: 1, aliases: SAMUEL },
  { code: '2SA', name: '2 Samuel', chapters: 24, number: 2, aliases: SAMUEL },
  { code: '1KI', name: '1 Reyes', chapters: 22, number: 1, aliases: KINGS },
  { code: '2KI', name: '2 Reyes', chapters: 25, number: 2, aliases: KINGS },
  { code: '1CH', name: '1 Crónicas', chapters: 29, number: 1, aliases: CHRONICLES },
  { code: '2CH', name: '2 Crónicas', chapters: 36, number: 2, aliases: CHRONICLES },
  { code: 'EZR', name: 'Esdras', chapters: 10, aliases: ['Esdras', 'Esd'] },
  { code: 'NEH', name: 'Nehemías', chapters: 13, aliases: ['Nehemías', 'Neh', 'Ne'] },
  { code: 'EST', name: 'Ester', chapters: 10, aliases: ['Ester', 'Est'] },
  { code: 'JOB', name: 'Job', chapters: 42, aliases: ['Job'] },
  { code: 'PSA', name: 'Salmos', chapters: 150, aliases: ['Salmos', 'Salmo', 'Sal', 'Sl'] },
  { code: 'PRO', name: 'Proverbios', chapters: 31, aliases: ['Proverbios', 'Prov', 'Pro', 'Pr'] },
  { code: 'ECC', name: 'Eclesiastés', chapters: 12, aliases: ['Eclesiastés', 'Ecl', 'Ec'] },
  {
    code: 'SNG',
    name: 'Cantares',
    chapters: 8,
    aliases: ['Cantar de los Cantares', 'Cantares', 'Cant', 'Cnt', 'Ct'],
  },
  { code: 'ISA', name: 'Isaías', chapters: 66, aliases: ['Isaías', 'Isa', 'Is'] },
  { code: 'JER', name: 'Jeremías', chapters: 52, aliases: ['Jeremías', 'Jer', 'Jr'] },
  { code: 'LAM', name: 'Lamentaciones', chapters: 5, aliases: ['Lamentaciones', 'Lam', 'Lm'] },
  { code: 'EZK', name: 'Ezequiel', chapters: 48, aliases: ['Ezequiel', 'Ezeq', 'Eze', 'Ez'] },
  { code: 'DAN', name: 'Daniel', chapters: 12, aliases: ['Daniel', 'Dan', 'Dn'] },
  { code: 'HOS', name: 'Oseas', chapters: 14, aliases: ['Oseas', 'Os'] },
  { code: 'JOL', name: 'Joel', chapters: 3, aliases: ['Joel', 'Jl'] },
  { code: 'AMO', name: 'Amós', chapters: 9, aliases: ['Amós', 'Am'] },
  { code: 'OBA', name: 'Abdías', chapters: 1, aliases: ['Abdías', 'Abd'] },
  { code: 'JON', name: 'Jonás', chapters: 4, aliases: ['Jonás', 'Jon'] },
  { code: 'MIC', name: 'Miqueas', chapters: 7, aliases: ['Miqueas', 'Miq', 'Mi'] },
  { code: 'NAM', name: 'Nahúm', chapters: 3, aliases: ['Nahúm', 'Nah', 'Na'] },
  { code: 'HAB', name: 'Habacuc', chapters: 3, aliases: ['Habacuc', 'Hab'] },
  { code: 'ZEP', name: 'Sofonías', chapters: 3, aliases: ['Sofonías', 'Sof'] },
  { code: 'HAG', name: 'Hageo', chapters: 2, aliases: ['Hageo', 'Hag'] },
  { code: 'ZEC', name: 'Zacarías', chapters: 14, aliases: ['Zacarías', 'Zac'] },
  { code: 'MAL', name: 'Malaquías', chapters: 4, aliases: ['Malaquías', 'Mal'] },
  { code: 'MAT', name: 'Mateo', chapters: 28, aliases: ['Mateo', 'Mat', 'Mt'] },
  { code: 'MRK', name: 'Marcos', chapters: 16, aliases: ['Marcos', 'Mar', 'Mr', 'Mc'] },
  { code: 'LUK', name: 'Lucas', chapters: 24, aliases: ['Lucas', 'Luc', 'Lc'] },
  { code: 'JHN', name: 'Juan', chapters: 21, aliases: JOHN },
  { code: 'ACT', name: 'Hechos', chapters: 28, aliases: ['Hechos', 'Hech', 'Hch'] },
  { code: 'ROM', name: 'Romanos', chapters: 16, aliases: ['Romanos', 'Rom', 'Ro', 'Rm'] },
  { code: '1CO', name: '1 Corintios', chapters: 16, number: 1, aliases: CORINTHIANS },
  { code: '2CO', name: '2 Corintios', chapters: 13, number: 2, aliases: CORINTHIANS },
  { code: 'GAL', name: 'Gálatas', chapters: 6, aliases: ['Gálatas', 'Gál', 'Gá'] },
  { code: 'EPH', name: 'Efesios', chapters: 6, aliases: ['Efesios', 'Efe', 'Ef'] },
  { code: 'PHP', name: 'Filipenses', chapters: 4, aliases: ['Filipenses', 'Flp', 'Fil'] },
  { code: 'COL', name: 'Colosenses', chapters: 4, aliases: ['Colosenses', 'Col'] },
  { code: '1TH', name: '1 Tesalonicenses', chapters: 5, number: 1, aliases: THESSALONIANS },
  { code: '2TH', name: '2 Tesalonicenses', chapters: 3, number: 2, aliases: THESSALONIANS },
  { code: '1TI', name: '1 Timoteo', chapters: 6, number: 1, aliases: TIMOTHY },
  { code: '2TI', name: '2 Timoteo', chapters: 4, number: 2, aliases: TIMOTHY },
  { code: 'TIT', name: 'Tito', chapters: 3, aliases: ['Tito', 'Tit'] },
  { code: 'PHM', name: 'Filemón', chapters: 1, aliases: ['Filemón', 'Filem', 'Flm'] },
  { code: 'HEB', name: 'Hebreos', chapters: 13, aliases: ['Hebreos', 'Heb', 'He'] },
  { code: 'JAS', name: 'Santiago', chapters: 5, aliases: ['Santiago', 'Sant', 'Stg'] },
  { code: '1PE', name: '1 Pedro', chapters: 5, number: 1, aliases: PETER },
  { code: '2PE', name: '2 Pedro', chapters: 3, number: 2, aliases: PETER },
  { code: '1JN', name: '1 Juan', chapters: 5, number: 1, aliases: JOHN },
  { code: '2JN', name: '2 Juan', chapters: 1, number: 2, aliases: JOHN },
  { code: '3JN', name: '3 Juan', chapters: 1, number: 3, aliases: JOHN },
  { code: 'JUD', name: 'Judas', chapters: 1, aliases: ['Judas', 'Jud'] },
  { code: 'REV', name: 'Apocalipsis', chapters: 22, aliases: ['Apocalipsis', 'Apoc', 'Ap'] },
];
