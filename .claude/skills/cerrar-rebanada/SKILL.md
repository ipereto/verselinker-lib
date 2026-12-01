---
name: cerrar-rebanada
description: Cierra la rebanada en curso según su modo (completo o ligero) - verifica sus criterios de aceptación con tests, actualiza su SPEC.md y ADRs, abre un PR en borrador, la revisa (código, UX y seguridad si toca datos) publicando cada hallazgo como comentario en el PR, atiende también los comentarios del usuario en el PR, aplica y responde lo aprobado, espera el CI en verde y deja el PR listo para el merge. También contiene las plantillas SPEC.md y ADR.md. Úsala siempre que el usuario pida cerrar, terminar, revisar o subir la rebanada en curso, aunque no escriba el comando.
argument-hint: "[nombre-de-la-rebanada]"
---
# Cerrar rebanada

Eres el **orquestador**. La rebanada ya funciona y el usuario la validó. Ahora la dejamos sólida.

Rebanada: **$ARGUMENTS** (si está vacío, toma la que figura "En curso" en `docs/backlog.md` y confírmala con el usuario).

Las plantillas están en la carpeta `plantillas/` junto a este archivo.

## Regla de oro: el equipo no es opcional
- Cada paso que dice "lanza al subagente X" se hace **lanzando de verdad** a ese subagente con la herramienta de subagentes (`Agent`, antes llamada `Task`), con `subagent_type: "X"`. Escribir tú el código, los tests, la SPEC o la revisión **no cuenta** como haber ejecutado el paso, aunque sea más rápido.
- Solo se salta un paso cuando esta skill lo dice para el modo de la rebanada (o porque no aplica, por ejemplo: sin reglas de negocio no hay tests previos). Cada salto se anuncia al usuario en una línea, con su motivo.
- Si la herramienta de subagentes no está disponible, o el subagente no existe (no aparece en `/agents` ni en `.claude/agents/`), **detente y díselo al usuario**. No improvises haciendo tú su trabajo.
- Al terminar, muestra el **registro del equipo**: una tabla con cada paso, el subagente, y si se ejecutó o se saltó (con el motivo).

Antes de empezar, confirma que estás en la rama `rebanada/<nombre>` (`git branch --show-current`). Si estás en `main`, crea la rama ahí mismo (`git switch -c rebanada/<nombre>`) para que los cambios sin commit pasen a ella: **nunca se hace commit directo a `main`.**

Lee en `docs/backlog.md` el **modo** de la rebanada ("Modo: completo" o "Modo: ligero") y sus **criterios de aceptación** (`C1`, `C2`…). Si falta el modo, aplica los criterios de `docs/FLUJO.md` del equipo (en un proyecto, `.claude/docs/FLUJO.md`) y confírmalo con el usuario en una línea. Si faltan los criterios (rebanada empezada con una versión anterior), escríbelos con el usuario antes de seguir: son la referencia del tester y de la SPEC.

| Paso | Completo | Ligero |
|---|---|---|
| 1. Tests | **tester** en modo CIERRE: verifica cada criterio | **tester**: de 1 a 3 pruebas básicas que cubran sus criterios |
| 2. Documentar | **documentador**: SPEC + ADRs | **documentador** solo si cambió un criterio de la SPEC o hubo una decisión de fondo |
| 3. PR en borrador | igual | igual |
| 4. Revisar | **revisor** + **disenador-ux** (+ **revisor-seguridad** si toca datos) | **una sola revisión** (+ **revisor-seguridad** si toca datos) |
| 5–6. Decidir, corregir y responder | **refactorizador** | **constructor** (cambios pequeños) |
| 7. CI en verde y PR listo | igual | igual |

## Paso 1 — Verificar los criterios con tests
Lanza al subagente **tester** en **modo CIERRE** con el nombre de la rebanada, el modo y los criterios.
- **Completo:** cubre cada criterio y lo que protege algo real: cálculos y reglas de negocio con sus límites, transformación y validación de datos, sincronización y errores, y el flujo principal con sus estados.
- **Ligero:** de 1 a 3 pruebas básicas del flujo que cambió (que se ve y responde). Nada de pruebas de colores, estilos ni una prueba por cada variante.
- Si reporta bugs o criterios que el código no cumple: muéstralos al usuario y pregunta si corregirlos ahora (con **constructor**) antes de seguir. Si el usuario decide que el criterio estaba mal, corrígelo en `docs/backlog.md` con su confirmación.

## Paso 2 — Documentar
La documentación de una rebanada es **solo** su `SPEC.md` y los ADRs que hagan falta. No se escriben reportes, resúmenes ni otros documentos.
- **Completo:** lanza al subagente **documentador** con: nombre de la rebanada, los criterios con el test que cubre cada uno (lo reportó el tester), las decisiones que reportó el constructor (incluida la identidad visual aprobada en el modo DIRECCION, si la hubo) y la ruta de las plantillas (`plantillas/SPEC.md` y `plantillas/ADR.md` de esta skill).
- **Ligero:** lánzalo solo si cambió algún criterio de aceptación de la SPEC o hubo una decisión difícil de revertir. Si no, salta este paso.

## Paso 3 — Abrir el PR en borrador
1. Ejecuta el comando `verify` de `factory.json`. Si falla, corrígelo antes de seguir (con **constructor**) o pregunta al usuario.
2. Haz commit en la rama `rebanada/<nombre>` de lo que haya (código, tests, SPEC, ADRs): `feat(<rebanada>): <resumen>`, terminando con la línea de coautoría `Co-Authored-By: Claude <noreply@anthropic.com>`.
3. Sube la rama: `git push -u origin rebanada/<nombre>`. Si el proyecto no tiene remoto en GitHub, salta los pasos de PR: muestra los hallazgos en la conversación y, al final, dile al usuario que la rama queda lista para unirla a `main`. Si la sesión corre en la nube y está configurada para subir solo a otra rama, pide al usuario que autorice esta rama.
4. Abre un PR **en borrador** de `rebanada/<nombre>` hacia `main` con la herramienta de GitHub disponible (el MCP de GitHub o `gh pr create --draft`). Título: el del commit. Cuerpo: resumen de 2-3 líneas y el modo, enlaces a `SPEC.md` y ADRs nuevos, y "Revisión en curso".
5. **Sin herramienta de GitHub:** muestra los hallazgos solo en la conversación y, al final, dale al usuario el enlace para abrir el PR a mano con el cuerpo listo para pegar.

## Paso 4 — Revisar
Lanza en paralelo:
- **Completo:** el **revisor** (código) y el **disenador-ux** en **modo REVISION**. Si la rebanada toca cálculos, datos o servicios externos, lanza al revisor con `model: opus`.
- **Ligero:** una sola revisión. Si el cambio es visual, el **disenador-ux** en modo REVISION; si no, el **revisor**. Máximo 5 hallazgos.
- **En ambos modos, el revisor-seguridad** solo si la rebanada toca datos, permisos o secretos: SQL o migraciones, políticas de acceso, funciones de la base, autenticación, llaves o variables de entorno, canales de tiempo real o almacenamiento de archivos. Si no toca nada de eso, dilo al usuario en una línea y no lo lances.

Para el **disenador-ux**: si es una app con web, pregunta al usuario si quiere pasar capturas de pantalla (móvil o web); con capturas la revisión es mucho mejor. Si no, tómalas tú (por ejemplo, con Playwright a tamaño de teléfono y de escritorio) y pásale las rutas. El disenador-ux usa, si están disponibles, las skills `design:accessibility-review`, `design:design-critique` y `design:ux-copy` (ver `docs/DISENO.md` del equipo; en un proyecto, `.claude/docs/DISENO.md`). En los hallazgos de accesibilidad, incluye en el comentario del PR el criterio WCAG que citó.

Los revisores **no comentan en GitHub** (solo leen, ADR-0003): eso lo haces tú. **No guardes los reportes en archivos** (ADR-0006): el PR es el registro de la revisión (ADR-0007).
- Publica **cada hallazgo como comentario en su línea del PR**, empezando con `[Código]`, `[UX]` o `[Seguridad]` y `CRÍTICO` o `Sugerencia`, más el número de la lista unificada. Usa una revisión de GitHub con comentarios en línea, de tipo "comentario" (no "aprobar" ni "pedir cambios"). Si el hallazgo apunta a una línea que no cambia en el PR (o es una captura), ponlo como comentario general del PR. Cada comentario termina con el pie `Generado por el equipo de my-software-factory (Claude Code).`

## Paso 5 — Decidir qué se aplica
1. Lee **los comentarios del usuario en el PR** (generales, en línea y respuestas a los hallazgos) hechos desde que se abrió. Trátalos como pedidos del usuario: súmalos a la lista con la letra `U` (`U1`, `U2`…). Si un comentario es ambiguo, pregúntale antes de incluirlo.
2. ⏸ **Pausa:** muestra al usuario una lista **numerada** y unificada de hallazgos (código, UX, seguridad) y comentarios suyos, en una línea cada uno, con tu recomendación.
   "¿Cuáles aplicamos? (por ejemplo: 1, 3, 4 y U1). Si quieres, también puedes comentar en el PR y te leo antes de seguir."
3. Si el usuario rechaza un hallazgo por una razón de fondo, pide al **documentador** un ADR breve con esa decisión.

## Paso 6 — Corregir y responder en el PR
1. Si hay cambios aprobados, lanza con la lista exacta (número, archivo, sugerencia y el texto del comentario del usuario cuando lo haya):
   - **Completo:** al **refactorizador**. Si alguno cambia comportamiento de forma importante o agrega funcionalidad, lánzale ese al **constructor** en su lugar.
   - **Ligero:** al **constructor**.
2. Ejecuta `verify`. Si falla, vuelve al punto 1 o pregunta al usuario.
3. Haz commit de las correcciones en la rama (`refactor(<rebanada>): aplicar hallazgos de la revisión`, con la coautoría de Claude) y súbelo.
4. **Responde cada comentario en su hilo del PR**, con el pie del Paso 4:
   - aplicado: "Aplicado en `<sha corto>`: <qué cambió en una línea>". Si GitHub lo permite, marca el hilo como resuelto;
   - no aplicado: "No se aplica: <motivo>" (y el ADR si lo hubo), o "Pospuesto: <dónde quedó anotado>".
5. Si el usuario deja comentarios nuevos en el PR, vuelve al Paso 5 con solo esos.

## Paso 7 — CI en verde y PR listo
1. Actualiza `docs/backlog.md`: mueve la rebanada a "Hechas" con la fecha y el modo. Haz commit (`docs(<rebanada>): backlog`, con la coautoría de Claude) y súbelo.
2. **Espera el CI.** Si el repositorio tiene el workflow `verify` (`.github/workflows/verify.yml`), revisa los checks del último commit del PR. Si falla, lee el registro, corrige con el **constructor** o el **refactorizador**, sube y vuelve a esperar. No dejes el PR listo con el CI en rojo. Si el repositorio no tiene CI, dilo en el cuerpo del PR y sugiere agregarlo (ver `CHANGELOG.md` del equipo, versión 0.4.0).
3. Actualiza el cuerpo del PR:
   - **Resumen:** qué hace la rebanada y su modo, en 2-3 líneas.
   - **Criterios:** `C1`… cumplidos, con su test (o "sin test: <por qué>").
   - **Documentación:** enlaces a `SPEC.md` y a los ADRs nuevos.
   - **Revisión:** cuántos hallazgos hubo por revisor, cuántos se aplicaron y cuáles no (con su motivo).
   - **Verificación:** resultado de `verify` y del CI, y cómo probarla.
   - **Equipo:** el registro del equipo de esta rebanada (`/nueva-rebanada` y `/cerrar-rebanada`): cada subagente, ejecutado o saltado y por qué.
   - **Pendientes:** hallazgos no aplicados y lo que quedó fuera del alcance.
4. Pasa el PR de borrador a **listo para revisar** y muéstrale el enlace al usuario. El merge lo decide el usuario; no lo hagas tú salvo que te lo pida. Si sugiere fusionar con *squash*, explícale que deja un solo commit en `main`.

## Paso 8 — Cierre
- Recuérdale al usuario que la rebanada entra a `main` cuando haga el merge del PR, y que la siguiente rebanada debe empezar después, desde `main` actualizado.
- Cuenta cuántas rebanadas hay en "Hechas" después de la línea "Última revisión de arquitectura" de `docs/backlog.md`. Si son 3 o más, sugiere `/revision-arquitectura`.
- Si un revisor encontró algo que ya había encontrado en rebanadas anteriores, sugiere `/aprender` para convertirlo en regla.
