# ADR-0008: Intención antes de construir y verificación que bloquea

- **Estado:** Aceptada
- **Fecha:** 2026-11-26
- **Matiza:** ADR-0001 (resultados primero, specs después)

## Contexto
ADR-0001 deja la SPEC para después de construir, y hasta ahora el tester tenía orden de "fijar" el comportamiento sin cuestionarlo. Así, los tests y la SPEC confirmaban lo construido, no lo pedido: un error que nadie notó en la prueba manual quedaba congelado en ambos. Con agentes, lo que mejor funciona es darles un objetivo verificable antes de escribir código, para que iteren hasta cumplirlo (lo hacen Kiro con criterios EARS, Spec Kit y el TDD con agentes).

Además, el principio "lo verificable va en herramientas" no se cumplía: las reglas de complejidad del ESLint de la plantilla eran advertencias y `npm run lint` no fallaba con ellas, `jest --passWithNoTests` dejaba pasar `verify` sin un solo test, y nada corría `verify` en el PR salvo el propio agente.

## Decisión
1. **Criterios de aceptación antes de construir.** En la pausa del alcance se aprueban de 3 a 5 criterios en formato EARS ("Cuando <evento>, el sistema debe <respuesta>"). En modo completo los escribe el planificador; en modo ligero, el orquestador (1 o 2). Quedan en `docs/backlog.md` con un código (`C1`, `C2`…).
2. **Tests antes de la lógica, solo en el dominio.** En modo completo, si la rebanada tiene reglas de negocio puras (`domain/`), el tester escribe sus tests desde los criterios antes del constructor, y el constructor trabaja hasta que pasen. La interfaz sigue siendo "resultado primero".
3. **El tester verifica criterios, no fija lo construido.** Al cerrar, cada criterio tiene un test o queda marcado sin test, y si el código no cumple un criterio se reporta como bug. La SPEC cita los criterios por su código.
4. **`verify` bloquea de verdad:** `eslint . --max-warnings 0`, sin `--passWithNoTests`, y un solo límite de largo de función (50 líneas) igual en los estándares y en el lint.
5. **CI en cada PR:** la plantilla trae `.github/workflows/verify.yml`, y `/cerrar-rebanada` espera ese check en verde antes de dejar el PR listo para el merge.

## Alternativas consideradas
- **Spec-first completo** (requisitos, diseño y tareas antes del código): demasiada ceremonia para apps pequeñas; para la interfaz sigue valiendo ver antes de especificar.
- **TDD en todas las capas:** en la interfaz los tests escritos antes cambian con cada ajuste visual; el costo no compensa.
- **Dejar las reglas de complejidad como advertencias:** el agente las ignora, porque nada se lo impide.

## Consecuencias
- ✅ Los tests y la SPEC miden lo pedido, no solo lo construido.
- ✅ El agente tiene un objetivo verificable en el dominio y puede iterar sin preguntar.
- ✅ Lo que el lint marca, bloquea; y el PR muestra si `verify` pasa sin depender del agente.
- ⚠️ Pausa 1 un poco más larga: hay que leer y aprobar los criterios.
- ⚠️ Proyectos existentes: `--solo-equipo` actualiza agentes y skills, pero el `package.json`, el `eslint.config.js` y el workflow de CI se cambian a mano (ver `CHANGELOG.md`). Al pasar a `--max-warnings 0` pueden aparecer avisos viejos que hay que corregir.
