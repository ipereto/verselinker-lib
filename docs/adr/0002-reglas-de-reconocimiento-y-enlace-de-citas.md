# ADR-0002: Reglas de reconocimiento y enlace de citas

- **Estado:** Aceptada
- **Fecha:** 2026-12-01
- **Rebanada:** citas

## Contexto
Las citas en español son ambiguas ("Mi", "Is", "Am" son palabras comunes; "Jn", "Jon", "Jud" son libros distintos) y el texto que las rodea es libre. Iván aprobó las reglas de abajo durante la construcción de la rebanada `citas`. Solo generamos enlaces a la RV-SBT: no mostramos ni guardamos texto bíblico.

## Decisión
- **En un texto** el libro se reconoce solo con mayúscula inicial. `parseReference` y `bookByName` aceptan minúsculas.
- Una cita no se enlaza si está pegada a letras o números, o si sigue con un `:n` o `-n` no reconocido ("Jn 3:16a").
- **Enlace:** `#es_<USFM>_<cap>[_v1,v2,...]`, con numeración de la Reina-Valera. "Sal 23" enlaza el capítulo; "Sal 23-24" también solo el 23.
- Un rango dentro de un capítulo lista sus versículos. Un rango que cruza capítulos enlaza solo su primer versículo.
- En un libro de un capítulo el número es versículo ("Jud 3" → `JUD_1_3`).
- Un versículo mayor que 176 no se enlaza. Capítulos o versículos cero, rangos invertidos y capítulos fuera del libro tampoco.
- En una lista con comas ("Jn 3:16,18") solo se enlaza el primer rango.
- **Coma como separador de versículo** (estilo de ediciones católicas): si la coma va pegada al capítulo y antes no hubo `:` ni `.`, separa el versículo igual que `:` y `.`: "Jn 3,16" → `JHN_3_16`; "Jn 3,16-18" → `JHN_3_16,17,18`; en un libro de un capítulo "Jud 1,3" → `JUD_1_3`. Tras `:` o `.` la coma sigue abriendo una lista ("Jn 3:16,18" → `JHN_3_16`), y tras el guion del rango nunca separa versículo ("Jn 3:16-18,20" enlaza "Jn 3:16-18").
- Con espacio después de la coma ("Sal 23, 24", "Jn 3, 16") el número antes de la coma sigue siendo capítulo (decisión conservadora: así se escriben las listas de capítulos).

## Alternativas consideradas
- **Reconocer el libro también en minúsculas dentro del texto:** "mi 2 hijos" y "he 3 veces" se enlazarían por error.
- **Enlazar todos los versículos de un rango que cruza capítulos:** no se aprobó; se enlaza solo el primer versículo.
- **Coma como versículo también con espacio ("Jn 3, 16"):** se descartó; "Sal 23, 24" es una lista de salmos y se enlazaría el versículo 24 del 23.
- **Coma solo como lista ("Jn 3,16" → capítulo 3):** era la regla anterior; dejaba ",16" como texto en citas de ediciones católicas.

## Consecuencias
- ⚠️ Las palabras comunes que parecen libros (Mi, He, Is, Am, Os) no se enlazan en minúscula ("mi 2 hijos"), pero sí al inicio de una oración, porque la regla solo exige mayúscula inicial: "He 3 veces…" enlaza `HEB_3`.
- ✅ Un solo formato de enlace, fácil de cambiar en un lugar si la RV-SBT cambia.
- ⚠️ Un nombre en minúsculas dentro de un texto no se enlaza: quien escribe debe usar mayúscula.
- ⚠️ Las citas con varios rangos separados por coma pierden el resto: revisar si hace falta más adelante.
- ⚠️ "Sal 23,24" (sin espacio) se lee como Salmo 23, versículo 24, no como los salmos 23 y 24. Y si el número tras la coma no es un versículo posible ("Gn 1,200"), no se enlaza nada, igual que "Gn 1:200".
