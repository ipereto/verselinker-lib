# Citas bíblicas (citas)

> Criterios aprobados por Iván el 2026-11-27 (copiados de `devocional/docs/backlog.md`); el resto, derivado del código y las pruebas. Última actualización: 2026-12-01

## Propósito
Quien escribe una cita en español ("Juan 3:16", "1 Co 13:4-7", "Sal 23") obtiene un enlace a ese pasaje en la Reina-Valera de la Sociedad Bíblica Trinitaria (RV-SBT). La librería solo genera enlaces: no incluye ni muestra texto bíblico.

## Alcance
**Hace:**
- Encuentra las citas de un texto y dice en qué posición está cada una (`findCitations`).
- Parte un texto en trozos de texto y de enlace, en orden (`linkify`).
- Lee una cita suelta y devuelve su referencia (`parseReference`) y el código de libro (`bookByName`).
- Arma el enlace de una referencia (`toUrl`).
- Reconoce 66 libros con sus nombres, abreviaturas, acentos, puntos y numerales arábigos o romanos.

**No hace (todavía):**
- Mostrar ni guardar texto bíblico, en ninguna versión.
- Otros idiomas o versiones.
- Varios rangos separados por coma ("Jn 3:16,18"): solo enlaza el primer rango.
- Publicar una versión (el tag `vX.Y.Z` lo autoriza el usuario).

## Criterios de aceptación
| # | Criterio | Test |
|---|---|---|
| C1 | Cuando el texto contiene una cita con libro, capítulo y versículo o rango ("Juan 3:16", "1 Co 13:4-7"), el sistema debe devolver su posición en el texto y un enlace RV-SBT con el formato `#es_JHN_3_16` o `#es_1CO_13_4,5,6,7`. | `src/__tests__/citations.test.ts`, bloque "C1: cita con versículo o rango" y "linkify (C1)" |
| C2 | Cuando la cita es un capítulo entero ("Sal 23"), un rango que cruza capítulos ("Gn 1:1-2:3") o un libro de un solo capítulo ("Jud 3"), el sistema debe enlazar según las decisiones de enlace aprobadas. | `src/__tests__/citations.test.ts`, bloque "C2: capítulo entero, cruce de capítulos y libro de un capítulo" y "reglas aprobadas" ("Sal 23-24") |
| C3 | Cuando el libro se escribe con abreviatura, con o sin acento o punto, o con numeral ("1Co", "I Corintios", "Éx.", "Sal."), el sistema debe reconocer el mismo libro; y "Jn", "Jon", "Jud", "Jue", "Fil" y "Flm" deben resolver cada uno a su libro. | `src/__tests__/books.test.ts`, bloque "C3: reconocer el libro"; `src/__tests__/citations.test.ts`, bloque "C3: nombres en el texto" |
| C4 | Si el nombre de un libro aparece sin capítulo ("Job", "Am"), o con capítulo o versículo imposible (cero, o rango invertido "Jn 3:18-16"), el sistema debe dejar ese texto sin enlazar. | `src/__tests__/citations.test.ts`, bloques "C4: sin enlace cuando no hay cita válida" y "reglas aprobadas durante la construcción" |
| C5 | Cuando se compila la librería, el sistema debe producir un módulo ES sin dependencias que se importa desde GitHub (con tag) y desde jsDelivr, y `bibleLinks.ts` en devocional debe exponerlo con `npm run verify` en verde. | ⚠️ Parcial: `src/__tests__/api.test.ts` (solo comprueba que el módulo se importa), `devocional/src/shared/lib/__tests__/bibleLinks.test.ts`, y las puertas `npm run verify` y `npm run check:dist`. Ver Inconsistencias. |

## Reglas de negocio
**Reconocimiento en un texto**
- El libro se reconoce en un texto solo si su nombre empieza con mayúscula: "Mi 5:2" enlaza, "mi 2 hijos" no. Motivo: Mi, He, Is, Am y Os son también palabras comunes.
- ⚠️ Consecuencia: al inicio de una oración esas palabras sí se enlazan, porque la regla solo exige mayúscula inicial ("He 3 veces…" da `HEB_3`).
- La cita no puede estar pegada a letras o números, ni seguir con otro `:n` o `-n` no reconocido: "Jn 3:16a" y "Jn 3:1600" no enlazan. Un capítulo sin versículo tampoco puede seguir con `,n` pegado.
- La puntuación final no entra en la cita: "(Jn 3:16)." enlaza "Jn 3:16".
- Con `parseReference` y `bookByName` el libro también vale en minúsculas ("jn 3:16").
- "3 Juan 3:16" enlaza "Juan 3:16": "3 Juan" tiene un solo capítulo, así que no es una cita válida y se toma "Juan 3:16".

**Numeración y enlace**
- Capítulos y versículos según la Reina-Valera (Joel 3, Malaquías 4).
- Formato: `https://www.tbsonlinebible.com/#es_<USFM>_<cap>[_v1,v2,...]`.
- "Sal 23" enlaza `#es_PSA_23` (sin versículo). "Sal 23-24" enlaza también solo el capítulo 23.
- Un rango dentro de un capítulo lista todos sus versículos: "1 Co 13:4-7" → `1CO_13_4,5,6,7`.
- Un rango que cruza capítulos enlaza solo su primer versículo: "Gn 1:1-2:3" → `GEN_1_1`. El texto completo sigue siendo la etiqueta.
- En un libro de un capítulo el número es versículo: "Jud 3" → `JUD_1_3`; "Jud 3-5" → `JUD_1_3,4,5`.
- Ningún capítulo pasa de 176 versículos: un versículo mayor que 176 no se enlaza, pero 176 sí ("Sal 119:176").
- Capítulo o versículo cero, capítulo fuera del libro y rango invertido no se enlazan.
- En una lista con comas solo se enlaza el primer rango: "Jn 3:16,18" → `JHN_3_16`.
- La coma pegada al capítulo separa el versículo, igual que `:` y `.`, si antes no hubo `:` ni `.`: "Jn 3,16" → `JHN_3_16`; "Jn 3,16-18" → `JHN_3_16,17,18`; "Jud 1,3" → `JUD_1_3`. Tras el guion del rango nunca separa versículo: "Jn 3:16-18,20" enlaza "Jn 3:16-18".
- Con espacio tras la coma el número sigue siendo capítulo: "Sal 23, 24" → `PSA_23`; "Jn 3, 16" → `JHN_3`.
- ⚠️ Sin espacio, "Sal 23,24" es Salmo 23, versículo 24. "Jn 3,16a" y "Jn 3,1600" no enlazan, y "Gn 1,200" tampoco (versículo imposible).
- Un rango de un solo versículo ("Jn 3:16-16") queda como "Jn 3:16".

**Contenido**
- La librería nunca devuelve ni guarda texto bíblico: solo texto de entrada y enlaces.

**Errores**
- `findCitations`, `linkify` y `parseReference` no lanzan errores: lo que no es cita queda sin enlazar, o devuelve `null`.
- `toUrl` lanza un `Error` (en español) si la referencia no existe. Quien lo llama debe pasarle una referencia validada.

## Resultados según la entrada
| Entrada | Resultado |
|---|---|
| Texto con citas válidas | Lista de `Citation` en orden, con posición, texto y enlace |
| Texto sin citas, o vacío | Lista vacía; `linkify` devuelve un solo trozo de texto (o ninguno si está vacío) |
| Cita suelta válida | `Reference` |
| Cita suelta no válida | `null` |
| Referencia no válida pasada a `toUrl` | Error en español |

No hay pantallas: la librería no tiene estados de interfaz.

## Dependencias
- **Usa:** nada en tiempo de ejecución. Solo código de `src/shared/` y de esta rebanada.
- **Expone (`src/index.ts`):** `bookByName`, `findCitations`, `linkify`, `parseReference`, `toUrl`, y los tipos `BookCode`, `Citation`, `Reference`, `Segment`.
- **Consumido por:** devocional, solo desde `src/shared/lib/bibleLinks.ts` (ADR-0017 de devocional).

## Decisiones relacionadas
- ADR-0002: Reglas de reconocimiento y enlace de citas (este repo).
- ADR-0017: Integración de verselinker-lib (devocional).

## Inconsistencias
- **C5 sin prueba de ejecución completa.** `api.test.ts` solo comprueba que el módulo se importa como objeto. La ausencia de dependencias la vigila `check:arch` (regla de `src/` sin paquetes npm), no una prueba. La importación desde GitHub con tag y desde jsDelivr no se ha probado: no hay tag `v0.1.0` (se espera la autorización de Iván) y devocional usa un commit fijo.
- **Ubicación de pruebas.** ADR-0001 dice que cada rebanada tiene su `__tests__/` dentro de `src/features/<rebanada>/`. Aquí las pruebas están en `src/__tests__/` y entran por la API pública (`../index`). Se deja así por ahora; el próximo `/revision-arquitectura` decide si se ajusta el ADR-0001 o las pruebas.
