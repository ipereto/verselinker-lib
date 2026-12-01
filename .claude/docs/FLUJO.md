# El flujo de rebanadas

## La idea
En lugar de especificar todo antes de construir (spec-first) o de construir sin dejar rastro (vibe coding), cada funcionalidad pasa por un **ciclo corto**:

> **intención → resultado → spec → decisión → diseño**

Primero se fija **qué tiene que pasar** (3 a 5 criterios de aceptación, no un diseño). Después se ve funcionando. Luego se comprueba contra esos criterios con tests, se documenta desde el código real, se revisa y se mejora (ADR-0001, matizado por ADR-0008). El ciclo se repite en cada rebanada, así la deuda técnica nunca se acumula hasta volverse una reescritura.

## Qué es una rebanada
Una funcionalidad **pequeña y completa**: atraviesa interfaz, lógica y datos, y el usuario puede usarla de punta a punta. Se construye en una sesión.

| ✅ Rebanada | ❌ No es una rebanada |
|---|---|
| "Registrar cliente" | "Hacer toda la base de datos" |
| "Buscar cliente por nombre" | "Crear todos los componentes" |
| "Ver historial de un cliente" | "Módulo de clientes completo" |

## El ciclo completo

Modo completo (en el ligero se saltan el planificador, los tests previos, el flujo UX, el documentador si no hace falta y una de las dos revisiones):

```
/nueva-rebanada "<funcionalidad>"
   1. Planificador ── alcance mínimo + criterios C1…C5 ── ⏸ apruebas
                      se crea la rama rebanada/<nombre> desde main
   2. Tester ───────── tests del dominio desde los criterios
                      (solo si hay reglas de negocio; fallan a propósito)
   3. Diseñador UX ── identidad visual (solo la primera vez, ⏸ apruebas)
                      flujo, estados y textos
   4. Constructor ─── implementación rápida; tests del dominio en verde
                      ⏸ pruebas y pides cambios hasta quedar conforme

/cerrar-rebanada
   5. Tester ───────── verifica cada criterio; si no se cumple, es un bug
   6. Documentador ─── SPEC.md (criterios + su test) + ADRs
   7. verify + commit en la rama + PR en borrador hacia main
   8. Revisor + UX (+ Seguridad si toca datos) ── en paralelo;
                      cada hallazgo se publica como comentario en el PR
                      ⏸ eliges qué corregir (y puedes comentar en el PR)
   9. Refactorizador ─ aplica lo aprobado y tus comentarios, tests en verde;
                      se responde cada comentario en su hilo
  10. CI en verde ──── PR listo para revisar ──── ⏸ haces el merge

Cada 3–5 rebanadas:
/revision-arquitectura
  en la rama rebanada/rev-arch-<fecha> desde main
  Arquitecto ──────── revisión global ────────── ⏸ decides qué hacer
  commit + PR hacia main ─────────────────────── ⏸ haces el merge
```

## Dos modos: completo y ligero
No todo cambio necesita el mismo esfuerzo. Al aprobar el alcance se elige el modo, y queda anotado en `docs/backlog.md`.

| | Completo | Ligero |
|---|---|---|
| **Cuándo** | Cálculos o reglas de negocio, datos guardados (modelo, sincronización, migraciones), autenticación, reglas de seguridad, servicios externos (Firebase, APIs), o un cambio grande | Cambios visuales o de textos (estilos, colores, disposición, copia, íconos, ajustes de una pantalla existente) que no tocan datos ni cálculos |
| **Al iniciar** | Planificador (alcance + 3 a 5 criterios) → Tester (tests del dominio, si hay reglas de negocio) → Diseñador UX (si hay flujo nuevo) → Constructor | El orquestador escribe el alcance y 1 o 2 criterios → Constructor |
| **Tests** | Los que protegen algo real (dominio, datos, flujo principal y estados) | De 1 a 3 pruebas básicas |
| **Documentación** | `SPEC.md` + ADRs | `SPEC.md` solo si cambió un criterio; ADR solo si hubo una decisión de fondo |
| **Revisión** | Revisor + Diseñador UX (+ Revisor de seguridad si toca datos, permisos o secretos) | Una sola (UX si es visual; si no, revisor), más el de seguridad si toca datos |
| **Correcciones** | Refactorizador | Constructor |

Si hay duda, se usa el **completo**. El usuario puede cambiar el modo en la pausa del alcance.

## Qué se documenta
Solo dos cosas: la `SPEC.md` de cada rebanada y los ADRs de las decisiones difíciles de revertir. Los criterios de aceptación viven en `docs/backlog.md` mientras la rebanada está en curso y pasan a su `SPEC.md` al cerrar. Los hallazgos de las revisiones no se guardan en archivos: quedan como comentarios en el PR.

## Los puntos de pausa (⏸)
Son tuyos: ahí se decide el producto y la calidad.
1. **Alcance y criterios:** ¿es lo mínimo que entrega valor? ¿los criterios dicen lo que de verdad quieres?
2. **Validación:** ¿es lo que querías? (con la app en la mano)
3. **Hallazgos:** ¿qué se corrige ahora y qué no? (en la conversación o comentando en el PR)
4. **Merge:** ¿entra la rebanada a `main`?

## Qué garantiza cada capa
| Capa | Garantía |
|---|---|
| `CLAUDE.md` | Contexto y reglas siempre presentes |
| Skills de estándares | Criterio al escribir y revisar código |
| Hook de lint | Cada edición pasa el linter (siempre, no "casi siempre") |
| `npm run verify` | Tipos, lint (las advertencias también bloquean), arquitectura, duplicación y tests antes del commit |
| CI en el PR | `verify` corre en GitHub en cada PR, sin depender de que el agente lo haya ejecutado |
| Criterios de aceptación | Los tests y la SPEC miden lo que pediste, no solo lo que se construyó |
| Tests | Se puede refactorizar sin miedo |
| Revisores | Juicio humano-like sobre diseño, experiencia y seguridad de datos, visible en el PR |
| ADRs | Las decisiones no se olvidan ni se discuten dos veces |

## Plugins de diseño
El diseñador UX, el constructor y el arquitecto se apoyan en los plugins `frontend-design` y `design` de Anthropic cuando están disponibles: dirección visual, auditoría de accesibilidad WCAG 2.1 AA, crítica de diseño, textos de interfaz y auditoría del sistema de diseño. No agregan pasos ni pausas. Ver [DISENO.md](DISENO.md).

## Cómo se comunican los agentes
Los subagentes no hablan entre sí: todo pasa por el **orquestador** (la sesión principal), que les da un prompt con el contexto y recibe un resumen con formato fijo. La información pesada viaja por **archivos** del repositorio: `docs/backlog.md` (alcance, modo y criterios), `SPEC.md` y `docs/adr/`. Los reportes de revisión no se guardan en archivos (ADR-0006): al cerrar, el **PR** es el lugar donde se publican los hallazgos, tus comentarios y las respuestas (ADR-0007).
