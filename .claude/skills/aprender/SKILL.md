---
name: aprender
description: Convierte un comentario del usuario en una regla permanente del sistema (CLAUDE.md del proyecto, estándares, lint o ADR) para que no vuelva a pasar. Úsalo cuando el usuario diga "que quede como regla", "no vuelvas a..." o cuando un hallazgo se repita.
argument-hint: <la regla o el comentario>
---
# Aprender una regla

Comentario del usuario: **$ARGUMENTS** (si está vacío, pregúntale qué quiere convertir en regla).

## 1. Clasificar
Decide dónde vive la regla:

| Si la regla... | Va en |
|---|---|
| es una decisión de diseño con alternativas y consecuencias | **ADR** en `docs/adr/` (subagente **documentador**) |
| es verificable automáticamente (imports, complejidad, estilo) | **Lint o dependency-cruiser** del proyecto, más una línea en `CLAUDE.md` |
| aplica solo a este proyecto | **`CLAUDE.md`** del proyecto, sección "Reglas del proyecto" |
| aplica a todos tus proyectos | **Propuesta para el plugin** (ver paso 3) |

Si dudas entre dos, prefiere la más automática: un linter se cumple siempre, un texto solo la mayoría de las veces.

## 2. Redactar
- Escríbela como instrucción concreta, con el **porqué** y, si ayuda, un ejemplo de "así sí / así no".
- Una regla, una línea (dos como máximo) en `CLAUDE.md`. Si es más larga, va en un ADR y `CLAUDE.md` lo referencia.
- Verifica que no contradiga reglas o ADRs existentes. Si contradice, muéstralo y pregunta cuál manda.

## 3. Mostrar y confirmar
⏸ Muestra al usuario exactamente qué archivo cambia y el texto nuevo. Aplica solo con su confirmación.

Si la regla es **para todos los proyectos**, no edites el plugin instalado (es una copia en caché). En su lugar:
1. Agrega la propuesta a `docs/propuestas-plugin.md` del proyecto actual.
2. Dile al usuario que la incorpore en su repositorio `my-software-factory` (ver `docs/MEJORAR-EL-SISTEMA.md` del plugin) y actualice el plugin.

## 4. Commit
`chore(reglas): <resumen de la regla>`, con la línea de coautoría de Claude (ver `CLAUDE.md`).
