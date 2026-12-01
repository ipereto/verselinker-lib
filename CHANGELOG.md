# Changelog

Formato [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y [versionado semántico](https://semver.org/lang/es/).
Cada versión usa el encabezado `## [X.Y.Z] — AAAA-MM-DD`; el release de GitHub toma de ahí sus notas.

## [Sin publicar]

## [0.1.0] — 2026-12-01

### Agregado
- `findCitations(text)`: encuentra citas bíblicas en español dentro de un texto, con posición, texto y enlace a la RV-SBT.
- `linkify(text)`: parte el texto en segmentos de texto y de enlace.
- `parseReference(text)`, `toUrl(ref)` y `bookByName(name)`, con los tipos `BookCode`, `Reference`, `Citation` y `Segment`.
- Tabla de los 66 libros con códigos USFM, nombres y abreviaturas usuales (RV60 y SBT), con o sin acento, punto o numeral romano.
- La coma pegada al capítulo separa el versículo, como `:` y `.` ("Jn 3,16" → `JHN_3_16`, "Jn 3,16-18" → `JHN_3_16,17,18`). Tras `:` o `.` sigue abriendo una lista ("Jn 3:16,18" → `JHN_3_16`), y con espacio ("Sal 23, 24") el número sigue siendo capítulo.
- Condición `default` en `exports`, para que la resuelvan también Jest y Metro (React Native).
- Proyecto inicial con my-software-factory (libreria-typescript).
