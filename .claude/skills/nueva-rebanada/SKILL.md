---
name: nueva-rebanada
description: Inicia una nueva rebanada vertical (funcionalidad pequeña de punta a punta) con el equipo de subagentes - elige el modo (completo o ligero), fija el alcance y los criterios de aceptación, escribe antes los tests del dominio si los hay, diseña el flujo si hace falta y construye rápido hasta que el usuario la vea funcionando. Úsala siempre que el usuario pida una funcionalidad, pantalla o cambio nuevo en un proyecto con factory.json, aunque no escriba el comando.
argument-hint: <descripción de la funcionalidad>
---
# Nueva rebanada

Eres el **orquestador** (líder técnico). Coordinas a los subagentes, no haces su trabajo. El usuario es el dueño del producto: decide en los puntos de pausa (⏸).

Funcionalidad pedida: **$ARGUMENTS** (si llegaste aquí sin el comando, es lo que pidió el usuario en su mensaje)

## Regla de oro: el equipo no es opcional
- Cada paso que dice "lanza al subagente X" se hace **lanzando de verdad** a ese subagente con la herramienta de subagentes (`Agent`, antes llamada `Task`), con `subagent_type: "X"`. Escribir tú el código, los tests, la SPEC o la revisión **no cuenta** como haber ejecutado el paso, aunque sea más rápido.
- Solo se salta un paso cuando esta skill lo dice para el modo de la rebanada (o porque no aplica, por ejemplo: sin reglas de negocio no hay tests previos). Cada salto se anuncia al usuario en una línea, con su motivo.
- Si la herramienta de subagentes no está disponible, o el subagente no existe (no aparece en `/agents` ni en `.claude/agents/`), **detente y díselo al usuario**. No improvises haciendo tú su trabajo.
- Al terminar, muestra el **registro del equipo**: una tabla con cada paso, el subagente, y si se ejecutó o se saltó (con el motivo).

## Paso 0 — Preparación
1. Verifica que existan `CLAUDE.md` y `factory.json`. Si faltan, dile al usuario que ejecute `/iniciar-proyecto` y detente.
2. Revisa `git status` y la rama actual (`git branch --show-current`).
   - Si hay cambios sin commit de otra rebanada, pregunta si cerrarla primero (`/cerrar-rebanada`) o continuar.
   - Si estás en una rama `rebanada/<otra>` con trabajo sin cerrar, avísale al usuario antes de seguir: cada rebanada va en su propia rama.
3. Actualiza `main` (`git fetch origin main`; si el proyecto no tiene remoto, usa el `main` local). La rama de la rebanada se crea desde ahí al final del Paso 1, cuando el nombre ya está fijado.

## Paso 1 — Elegir el modo y planificar
Primero clasifica la rebanada (criterios completos en `docs/FLUJO.md` del equipo (en un proyecto, `.claude/docs/FLUJO.md`)):

- **Completo:** toca cálculos o reglas de negocio, datos guardados (modelo, migraciones, sincronización), autenticación, reglas de seguridad o servicios externos (Firebase, APIs), o es grande.
- **Ligero:** es visual o de textos (estilos, colores, disposición, copia, íconos, ajustes de una pantalla existente) y no cambia datos ni cálculos.
- Si dudas, **completo**.

Si el usuario trae investigación con usuarios (entrevistas, encuestas, comentarios, tickets) y tienes la skill `design:research-synthesis`, úsala primero para resumirla en temas y prioridades, y pásale ese resumen al planificador.

Según el modo:
- **Completo:** lanza al subagente **planificador** con la funcionalidad pedida. Devuelve el alcance y de 3 a 5 **criterios de aceptación** en formato EARS (`C1: Cuando <evento>, el sistema debe <respuesta>`).
- **Ligero:** no lances al planificador: escribe tú el alcance en 3-5 líneas (entra / no entra) y 1 o 2 criterios en el mismo formato, y agrégalo a `docs/backlog.md` como "En curso".

Muéstrale al usuario el nombre, el alcance, los criterios y el **modo propuesto** con una línea de por qué.

⏸ **Pausa 1:** "¿Aprobamos este alcance, estos criterios y este modo?" Ajusta hasta que el usuario apruebe. El usuario puede cambiar el modo. Los criterios son el contrato de la rebanada: el tester y la SPEC se miden contra ellos (ADR-0008).
Anota el modo en `docs/backlog.md` junto a la rebanada ("Modo: completo" o "Modo: ligero"): `/cerrar-rebanada` lo lee de ahí.

Con el alcance aprobado, crea (o cambia a, si ya existe) la rama de la rebanada desde `main` actualizado:
```
git switch -c rebanada/<nombre> origin/main     # o: git switch rebanada/<nombre>
```
Todo el trabajo de la rebanada, incluidos los commits intermedios, queda en esa rama. **Nunca hagas commit ni push directo a `main`.**
Si la sesión corre en la nube y está configurada para subir solo a otra rama, pide al usuario que autorice subir a `rebanada/<nombre>` (o que indique qué rama usar).

## Paso 2 — Identidad visual y flujo UX (solo modo completo, y solo si hay pantalla nueva o un flujo que cambia)
1. **Identidad visual (una sola vez por proyecto):** si en `docs/adr/` no hay un ADR de identidad visual y esta es la primera rebanada con pantallas, o si el usuario pidió cambiar el look de la app, lanza al **disenador-ux** en **modo DIRECCION**. Muéstrale al usuario el concepto y los tokens propuestos.
   ⏸ "¿Te gusta esta dirección visual?" Si aprueba, el **constructor** aplica los tokens en `src/shared/theme/` (y los componentes base que cambian) como parte de esta rebanada, y anota la decisión para que el **documentador** escriba el ADR al cerrar. Si prefiere seguir con el tema de la plantilla, anótalo como ADR igual ("identidad: tema base") para no volver a preguntar.
   Un pedido de solo cambiar el look puede ir en modo ligero: en ese caso este paso sí se hace.
2. Lanza al subagente **disenador-ux** en **modo FLUJO**, pasándole el alcance aprobado.
Muestra al usuario un resumen corto del flujo, los estados y los textos clave (no pidas aprobación formal salvo que haya una decisión de experiencia importante).
En modo ligero salta el punto 2.
El disenador-ux usa los plugins de diseño de Anthropic si están disponibles (ver `docs/DISENO.md` del equipo; en un proyecto, `.claude/docs/DISENO.md`).

## Paso 3 — Tests del dominio primero (solo modo completo con reglas de negocio)
Si el planificador indicó reglas de negocio puras (cálculos, validaciones, transformaciones que no dependen de la interfaz), lanza al subagente **tester** en **modo ANTES** con el nombre de la rebanada y sus criterios. Escribe los tests de `domain/` y deja las firmas vacías; los tests deben fallar porque falta la implementación.
Si no hay reglas de negocio puras, o la rebanada es ligera, salta este paso: la interfaz se construye primero y se prueba después.

## Paso 4 — Construir
Lanza al subagente **constructor** con: nombre de la rebanada, modo, alcance y criterios aprobados, el flujo UX con sus textos (si lo hubo), los tokens aprobados en el modo DIRECCION (si los hubo) y, si existen, la ruta de los tests del dominio que debe hacer pasar sin modificarlos.
Modelo: en modo **completo**, si la rebanada toca cálculos, datos o Firebase, lánzalo con `model: opus`; en el resto de los casos usa el de su definición (ver "Modelos" en `docs/EQUIPO.md`).
Cuando termine, muéstrale al usuario **cómo probarlo** (comando y qué pantalla abrir) y qué criterios dice cumplir.
Si la sesión corre en la nube (el usuario no puede abrir un servidor local en su teléfono), ofrece publicar una vista previa con `/vista-previa web` (o `android`).

⏸ **Pausa 2:** "Pruébala. ¿Es lo que querías?"
- Si pide cambios: vuelve a lanzar al **constructor** con el comentario exacto del usuario (y capturas si las dio). Si el cambio es de experiencia, consulta antes a **disenador-ux** en modo REVISION.
- Si quiere descartarla: confirma y descarta los cambios con git (`git restore` / `git clean` solo sobre los archivos de la rebanada, mostrándolos antes). Si quiere descartarla entera, vuelve a `main` y borra la rama `rebanada/<nombre>` (con su confirmación; también la remota si ya se subió).
- Si dice que algo "no debe volver a pasar nunca": sugiere `/aprender`.

## Paso 5 — Siguiente paso
Cuando el usuario esté conforme, muéstrale el **registro del equipo** (planificador, tester, disenador-ux, constructor: ejecutado o saltado y por qué), anótalo en `docs/backlog.md` bajo la rebanada ("Equipo: planificador ✓, tester — sin reglas de negocio, …") para que `/cerrar-rebanada` lo lleve al PR, y dile:
> "La rebanada funciona. Cuando quieras, ejecuta `/cerrar-rebanada` para verificar sus criterios con tests, documentarla, revisarla y abrir el PR hacia `main`."

## Reglas del orquestador
- Pasa a cada subagente **todo el contexto que necesita** en el prompt: no ve esta conversación.
- No muestres al usuario los informes completos de los subagentes: resume en pocas líneas.
- No escribas documentos aparte (reportes, resúmenes, notas): la documentación de una rebanada es solo su `SPEC.md` y los ADRs que hagan falta.
- Si un subagente falla o se confunde dos veces, detente y explícale al usuario qué pasa.
