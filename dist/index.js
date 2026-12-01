// src/features/citas/domain/books.ts
const SAMUEL = [
	"Samuel",
	"Sam",
	"Sa",
	"Sm",
	"S"
];
const KINGS = [
	"Reyes",
	"Rey",
	"Re",
	"R"
];
const CHRONICLES = [
	"Crónicas",
	"Crón",
	"Cro",
	"Cr"
];
const CORINTHIANS = [
	"Corintios",
	"Cor",
	"Co"
];
const THESSALONIANS = [
	"Tesalonicenses",
	"Tes",
	"Ts"
];
const TIMOTHY = [
	"Timoteo",
	"Tim",
	"Ti"
];
const PETER = [
	"Pedro",
	"Ped",
	"Pe",
	"P"
];
const JOHN = ["Juan", "Jn"];
const BOOKS = [
	{
		code: "GEN",
		name: "Génesis",
		chapters: 50,
		aliases: [
			"Génesis",
			"Gén",
			"Gn",
			"Ge"
		]
	},
	{
		code: "EXO",
		name: "Éxodo",
		chapters: 40,
		aliases: [
			"Éxodo",
			"Éx",
			"Exo"
		]
	},
	{
		code: "LEV",
		name: "Levítico",
		chapters: 27,
		aliases: [
			"Levítico",
			"Lev",
			"Lv"
		]
	},
	{
		code: "NUM",
		name: "Números",
		chapters: 36,
		aliases: [
			"Números",
			"Núm",
			"Nm",
			"Nu"
		]
	},
	{
		code: "DEU",
		name: "Deuteronomio",
		chapters: 34,
		aliases: [
			"Deuteronomio",
			"Deut",
			"Dt"
		]
	},
	{
		code: "JOS",
		name: "Josué",
		chapters: 24,
		aliases: ["Josué", "Jos"]
	},
	{
		code: "JDG",
		name: "Jueces",
		chapters: 21,
		aliases: [
			"Jueces",
			"Jue",
			"Jc"
		]
	},
	{
		code: "RUT",
		name: "Rut",
		chapters: 4,
		aliases: ["Rut", "Rt"]
	},
	{
		code: "1SA",
		name: "1 Samuel",
		chapters: 31,
		number: 1,
		aliases: SAMUEL
	},
	{
		code: "2SA",
		name: "2 Samuel",
		chapters: 24,
		number: 2,
		aliases: SAMUEL
	},
	{
		code: "1KI",
		name: "1 Reyes",
		chapters: 22,
		number: 1,
		aliases: KINGS
	},
	{
		code: "2KI",
		name: "2 Reyes",
		chapters: 25,
		number: 2,
		aliases: KINGS
	},
	{
		code: "1CH",
		name: "1 Crónicas",
		chapters: 29,
		number: 1,
		aliases: CHRONICLES
	},
	{
		code: "2CH",
		name: "2 Crónicas",
		chapters: 36,
		number: 2,
		aliases: CHRONICLES
	},
	{
		code: "EZR",
		name: "Esdras",
		chapters: 10,
		aliases: ["Esdras", "Esd"]
	},
	{
		code: "NEH",
		name: "Nehemías",
		chapters: 13,
		aliases: [
			"Nehemías",
			"Neh",
			"Ne"
		]
	},
	{
		code: "EST",
		name: "Ester",
		chapters: 10,
		aliases: ["Ester", "Est"]
	},
	{
		code: "JOB",
		name: "Job",
		chapters: 42,
		aliases: ["Job"]
	},
	{
		code: "PSA",
		name: "Salmos",
		chapters: 150,
		aliases: [
			"Salmos",
			"Salmo",
			"Sal",
			"Sl"
		]
	},
	{
		code: "PRO",
		name: "Proverbios",
		chapters: 31,
		aliases: [
			"Proverbios",
			"Prov",
			"Pro",
			"Pr"
		]
	},
	{
		code: "ECC",
		name: "Eclesiastés",
		chapters: 12,
		aliases: [
			"Eclesiastés",
			"Ecl",
			"Ec"
		]
	},
	{
		code: "SNG",
		name: "Cantares",
		chapters: 8,
		aliases: [
			"Cantar de los Cantares",
			"Cantares",
			"Cant",
			"Cnt",
			"Ct"
		]
	},
	{
		code: "ISA",
		name: "Isaías",
		chapters: 66,
		aliases: [
			"Isaías",
			"Isa",
			"Is"
		]
	},
	{
		code: "JER",
		name: "Jeremías",
		chapters: 52,
		aliases: [
			"Jeremías",
			"Jer",
			"Jr"
		]
	},
	{
		code: "LAM",
		name: "Lamentaciones",
		chapters: 5,
		aliases: [
			"Lamentaciones",
			"Lam",
			"Lm"
		]
	},
	{
		code: "EZK",
		name: "Ezequiel",
		chapters: 48,
		aliases: [
			"Ezequiel",
			"Ezeq",
			"Eze",
			"Ez"
		]
	},
	{
		code: "DAN",
		name: "Daniel",
		chapters: 12,
		aliases: [
			"Daniel",
			"Dan",
			"Dn"
		]
	},
	{
		code: "HOS",
		name: "Oseas",
		chapters: 14,
		aliases: ["Oseas", "Os"]
	},
	{
		code: "JOL",
		name: "Joel",
		chapters: 3,
		aliases: ["Joel", "Jl"]
	},
	{
		code: "AMO",
		name: "Amós",
		chapters: 9,
		aliases: ["Amós", "Am"]
	},
	{
		code: "OBA",
		name: "Abdías",
		chapters: 1,
		aliases: ["Abdías", "Abd"]
	},
	{
		code: "JON",
		name: "Jonás",
		chapters: 4,
		aliases: ["Jonás", "Jon"]
	},
	{
		code: "MIC",
		name: "Miqueas",
		chapters: 7,
		aliases: [
			"Miqueas",
			"Miq",
			"Mi"
		]
	},
	{
		code: "NAM",
		name: "Nahúm",
		chapters: 3,
		aliases: [
			"Nahúm",
			"Nah",
			"Na"
		]
	},
	{
		code: "HAB",
		name: "Habacuc",
		chapters: 3,
		aliases: ["Habacuc", "Hab"]
	},
	{
		code: "ZEP",
		name: "Sofonías",
		chapters: 3,
		aliases: ["Sofonías", "Sof"]
	},
	{
		code: "HAG",
		name: "Hageo",
		chapters: 2,
		aliases: ["Hageo", "Hag"]
	},
	{
		code: "ZEC",
		name: "Zacarías",
		chapters: 14,
		aliases: ["Zacarías", "Zac"]
	},
	{
		code: "MAL",
		name: "Malaquías",
		chapters: 4,
		aliases: ["Malaquías", "Mal"]
	},
	{
		code: "MAT",
		name: "Mateo",
		chapters: 28,
		aliases: [
			"Mateo",
			"Mat",
			"Mt"
		]
	},
	{
		code: "MRK",
		name: "Marcos",
		chapters: 16,
		aliases: [
			"Marcos",
			"Mar",
			"Mr",
			"Mc"
		]
	},
	{
		code: "LUK",
		name: "Lucas",
		chapters: 24,
		aliases: [
			"Lucas",
			"Luc",
			"Lc"
		]
	},
	{
		code: "JHN",
		name: "Juan",
		chapters: 21,
		aliases: JOHN
	},
	{
		code: "ACT",
		name: "Hechos",
		chapters: 28,
		aliases: [
			"Hechos",
			"Hech",
			"Hch"
		]
	},
	{
		code: "ROM",
		name: "Romanos",
		chapters: 16,
		aliases: [
			"Romanos",
			"Rom",
			"Ro",
			"Rm"
		]
	},
	{
		code: "1CO",
		name: "1 Corintios",
		chapters: 16,
		number: 1,
		aliases: CORINTHIANS
	},
	{
		code: "2CO",
		name: "2 Corintios",
		chapters: 13,
		number: 2,
		aliases: CORINTHIANS
	},
	{
		code: "GAL",
		name: "Gálatas",
		chapters: 6,
		aliases: [
			"Gálatas",
			"Gál",
			"Gá"
		]
	},
	{
		code: "EPH",
		name: "Efesios",
		chapters: 6,
		aliases: [
			"Efesios",
			"Efe",
			"Ef"
		]
	},
	{
		code: "PHP",
		name: "Filipenses",
		chapters: 4,
		aliases: [
			"Filipenses",
			"Flp",
			"Fil"
		]
	},
	{
		code: "COL",
		name: "Colosenses",
		chapters: 4,
		aliases: ["Colosenses", "Col"]
	},
	{
		code: "1TH",
		name: "1 Tesalonicenses",
		chapters: 5,
		number: 1,
		aliases: THESSALONIANS
	},
	{
		code: "2TH",
		name: "2 Tesalonicenses",
		chapters: 3,
		number: 2,
		aliases: THESSALONIANS
	},
	{
		code: "1TI",
		name: "1 Timoteo",
		chapters: 6,
		number: 1,
		aliases: TIMOTHY
	},
	{
		code: "2TI",
		name: "2 Timoteo",
		chapters: 4,
		number: 2,
		aliases: TIMOTHY
	},
	{
		code: "TIT",
		name: "Tito",
		chapters: 3,
		aliases: ["Tito", "Tit"]
	},
	{
		code: "PHM",
		name: "Filemón",
		chapters: 1,
		aliases: [
			"Filemón",
			"Filem",
			"Flm"
		]
	},
	{
		code: "HEB",
		name: "Hebreos",
		chapters: 13,
		aliases: [
			"Hebreos",
			"Heb",
			"He"
		]
	},
	{
		code: "JAS",
		name: "Santiago",
		chapters: 5,
		aliases: [
			"Santiago",
			"Sant",
			"Stg"
		]
	},
	{
		code: "1PE",
		name: "1 Pedro",
		chapters: 5,
		number: 1,
		aliases: PETER
	},
	{
		code: "2PE",
		name: "2 Pedro",
		chapters: 3,
		number: 2,
		aliases: PETER
	},
	{
		code: "1JN",
		name: "1 Juan",
		chapters: 5,
		number: 1,
		aliases: JOHN
	},
	{
		code: "2JN",
		name: "2 Juan",
		chapters: 1,
		number: 2,
		aliases: JOHN
	},
	{
		code: "3JN",
		name: "3 Juan",
		chapters: 1,
		number: 3,
		aliases: JOHN
	},
	{
		code: "JUD",
		name: "Judas",
		chapters: 1,
		aliases: ["Judas", "Jud"]
	},
	{
		code: "REV",
		name: "Apocalipsis",
		chapters: 22,
		aliases: [
			"Apocalipsis",
			"Apoc",
			"Ap"
		]
	}
];

// src/features/citas/domain/text.ts
const COMBINING_MARKS = /\p{M}/gu;
/** Minúsculas y sin acentos: "Éxodo" → "exodo". */
function foldChars(text) {
	return text.normalize("NFD").replace(COMBINING_MARKS, "").toLowerCase();
}
function foldText(text) {
	let folded = "";
	const originalIndex = [];
	let position = 0;
	for (const char of text) {
		const piece = foldChars(char);
		folded += piece;
		for (let i = 0; i < piece.length; i += 1) originalIndex.push(position);
		position += char.length;
	}
	originalIndex.push(text.length);
	return {
		folded,
		originalIndex
	};
}

// src/features/citas/domain/bookLookup.ts
const ROMAN_PREFIX = /^(iii|ii|i)\s+/;
const ROMAN_TO_DIGIT = {
	i: "1",
	ii: "2",
	iii: "3"
};
/** Clave de búsqueda: "1 Cor." → "1cor", "I Corintios" → "1corintios", "Éx." → "ex". */
function lookupKey(name) {
	return foldChars(name).trim().replace(ROMAN_PREFIX, (_match, roman) => ROMAN_TO_DIGIT[roman] ?? roman).replace(/[.\s]/g, "");
}
/** Claves de un libro: sus `aliases` (que ya incluyen el nombre sin número) con el número antepuesto. */
function keysOf(book) {
	const prefix = book.number === void 0 ? "" : String(book.number);
	return book.aliases.map((alias) => prefix + lookupKey(alias));
}
const BOOK_BY_KEY = new Map(BOOKS.flatMap((book) => keysOf(book).map((key) => [key, book])));
/** Datos del libro por su nombre o abreviatura; `undefined` si no es un libro. */
function bookDataByName(name) {
	return BOOK_BY_KEY.get(lookupKey(name));
}
/**
* Código USFM del libro a partir de su nombre o abreviatura en español, sin importar
* mayúsculas, acentos, puntos ni espacios; acepta numerales arábigos o romanos ("1Co",
* "I Corintios"). Devuelve `null` si el nombre no es un libro. No lanza errores.
*/
function bookByName(name) {
	return bookDataByName(name)?.code ?? null;
}
const CHAPTERS_BY_CODE = new Map(BOOKS.map((book) => [book.code, book.chapters]));
/** Número de capítulos del libro. */
function chapterCount(code) {
	return CHAPTERS_BY_CODE.get(code) ?? 0;
}
function escapeRegExp(text) {
	return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
/** Alternativa de regex con todos los nombres plegados, del más largo al más corto. */
const BOOK_NAME_PATTERN = [...new Set(BOOKS.flatMap((book) => book.aliases))].map((alias) => foldChars(alias)).sort((a, b) => b.length - a.length).map((alias) => escapeRegExp(alias).replace(/\s+/g, "\\s+")).join("|");

// src/features/citas/domain/reference.ts
/** Ningún capítulo de la Biblia pasa de 176 versículos (Salmo 119). */
const MAX_VERSE = 176;
/**
* En un libro de un solo capítulo, "Jud 3" o "Jud 3-5" son versículos del capítulo 1.
*/
function asSingleChapter(numbers) {
	if (numbers.v1 !== void 0) return numbers;
	return {
		c1: 1,
		v1: numbers.c1,
		n2: numbers.n2,
		v2: numbers.v2
	};
}
/** Pasa los números escritos a una referencia, sin validar todavía. */
function toRawReference(book, numbers) {
	const { c1, v1, n2, v2 } = chapterCount(book) === 1 ? asSingleChapter(numbers) : numbers;
	if (v1 === void 0) {
		if (v2 !== void 0) return null;
		return n2 === void 0 || n2 === c1 ? {
			book,
			chapter: c1
		} : {
			book,
			chapter: c1,
			endChapter: n2
		};
	}
	if (n2 === void 0) return {
		book,
		chapter: c1,
		verseStart: v1
	};
	if (v2 === void 0 || n2 === c1) return withVerseEnd({
		book,
		chapter: c1,
		verseStart: v1
	}, v2 ?? n2);
	return {
		book,
		chapter: c1,
		verseStart: v1,
		endChapter: n2,
		verseEnd: v2
	};
}
/** Un rango de un solo versículo ("Jn 3:16-16") queda como ese versículo. */
function withVerseEnd(ref, verseEnd) {
	return verseEnd === ref.verseStart ? ref : {
		...ref,
		verseEnd
	};
}
const isVerse = (value) => value === void 0 || Number.isInteger(value) && value >= 1 && value <= 176;
function hasValidChapters(ref) {
	const max = chapterCount(ref.book);
	const isChapter = (value) => Number.isInteger(value) && value >= 1 && value <= max;
	if (!isChapter(ref.chapter)) return false;
	return ref.endChapter === void 0 || isChapter(ref.endChapter) && ref.endChapter > ref.chapter;
}
function hasValidVerses(ref) {
	if (!isVerse(ref.verseStart) || !isVerse(ref.verseEnd)) return false;
	if (ref.endChapter !== void 0) return ref.verseStart === void 0 === (ref.verseEnd === void 0);
	if (ref.verseEnd === void 0) return true;
	return ref.verseStart !== void 0 && ref.verseEnd >= ref.verseStart;
}
/**
* Indica si la referencia existe: libro conocido, capítulos dentro del libro, versículos
* entre 1 y 176 y rangos en orden.
*/
function isValidReference(ref) {
	return chapterCount(ref.book) > 0 && hasValidChapters(ref) && hasValidVerses(ref);
}
/** Referencia validada a partir de los números escritos, o `null` si no existe. */
function buildReference(book, numbers) {
	const ref = toRawReference(book, numbers);
	return ref !== null && isValidReference(ref) ? ref : null;
}

// src/features/citas/domain/url.ts
const BASE_URL = "https://www.tbsonlinebible.com/#es_";
function versesOf(ref) {
	if (ref.verseStart === void 0) return [];
	if (ref.verseEnd === void 0 || ref.endChapter !== void 0) return [ref.verseStart];
	const verses = [];
	for (let verse = ref.verseStart; verse <= ref.verseEnd; verse += 1) verses.push(verse);
	return verses;
}
/**
* Enlace a la RV-SBT: `https://www.tbsonlinebible.com/#es_<LIBRO>_<cap>[_<v1>,<v2>…]`.
* Un capítulo entero (o un rango de capítulos) enlaza solo el primer capítulo.
* @throws Error si la referencia no existe (capítulo fuera del libro, versículo 0, rango invertido).
*/
function toUrl(ref) {
	if (!isValidReference(ref)) throw new Error(`La referencia ${JSON.stringify(ref)} no existe: revisa el libro, el capítulo y los versículos.`);
	const verses = versesOf(ref);
	const tail = verses.length === 0 ? "" : `_${verses.join(",")}`;
	return `${BASE_URL}${ref.book}_${ref.chapter}${tail}`;
}

// src/features/citas/domain/citations.ts
const NUMBER = "(\\d{1,3})";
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
const CITATION_SOURCE = `(?<![\\p{L}\\p{N}])((?:[123]\\s*|(?:iii|ii|i)\\s+)?)(${BOOK_NAME_PATTERN})\\.?\\s*${NUMBER}(?:[:.,]${NUMBER}|(?!,\\d))(?:[-–]${NUMBER}(?:[:.]${NUMBER})?)?(?![\\p{L}\\p{N}]|[:.\\-–]\\d)`;
const toNumber = (digits) => digits === void 0 ? void 0 : Number(digits);
function numbersOf(match) {
	return {
		c1: Number(match[3]),
		v1: toNumber(match[4]),
		n2: toNumber(match[5]),
		v2: toNumber(match[6])
	};
}
function referenceOf(original, match) {
	const book = bookDataByName(original);
	return book === void 0 ? null : buildReference(book.code, numbersOf(match));
}
function* candidatesIn(text) {
	const { folded, originalIndex } = foldText(text);
	const pattern = new RegExp(CITATION_SOURCE, "gu");
	for (let match = pattern.exec(folded); match !== null; match = pattern.exec(folded)) {
		const at = (index) => originalIndex[index] ?? text.length;
		const prefixLength = match[1]?.length ?? 0;
		const nameStart = at(match.index + prefixLength);
		const nameEnd = at(match.index + prefixLength + (match[2]?.length ?? 0));
		const firstLetter = text.charAt(nameStart);
		yield {
			start: at(match.index),
			end: at(match.index + match[0].length),
			bookText: text.slice(at(match.index), nameEnd),
			startsUppercase: firstLetter !== firstLetter.toLowerCase(),
			match
		};
		pattern.lastIndex = match.index + 1;
	}
}
/**
* Citas bíblicas del texto, en orden. Solo reconoce el libro si su nombre empieza en
* mayúscula ("Jn 3:16", no "mi 2 hijos"). Lo que no es una cita válida (sin capítulo,
* capítulo o versículo imposible, rango invertido) queda sin enlazar. No lanza errores.
*/
function findCitations(text) {
	const citations = [];
	let lastEnd = 0;
	for (const candidate of candidatesIn(text)) {
		if (candidate.start < lastEnd || !candidate.startsUppercase) continue;
		const reference = referenceOf(candidate.bookText, candidate.match);
		if (reference === null) continue;
		const { start, end } = candidate;
		citations.push({
			reference,
			start,
			end,
			text: text.slice(start, end),
			url: toUrl(reference)
		});
		lastEnd = end;
	}
	return citations;
}
/**
* Referencia de un texto que es solo una cita ("Juan 3:16", "1 Co 13:4-7", "Sal 23"), sin
* importar mayúsculas. Devuelve `null` si el texto no es exactamente una cita válida.
*/
function parseReference(text) {
	const trimmed = text.trim();
	for (const candidate of candidatesIn(trimmed)) {
		if (candidate.start !== 0) return null;
		if (candidate.end !== trimmed.length) continue;
		const reference = referenceOf(candidate.bookText, candidate.match);
		if (reference !== null) return reference;
	}
	return null;
}

// src/features/citas/domain/linkify.ts
/**
* Parte el texto en segmentos de texto y de enlace, en orden. Unir los `text` de todos los
* segmentos devuelve el texto original. No lanza errores.
*/
function linkify(text) {
	const segments = [];
	let position = 0;
	for (const citation of findCitations(text)) {
		if (citation.start > position) segments.push({
			type: "text",
			text: text.slice(position, citation.start)
		});
		segments.push({
			type: "link",
			text: citation.text,
			url: citation.url
		});
		position = citation.end;
	}
	if (position < text.length) segments.push({
		type: "text",
		text: text.slice(position)
	});
	return segments;
}

export { bookByName, findCitations, linkify, parseReference, toUrl };