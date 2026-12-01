# ADR-0003: Revisores, UX y arquitecto solo leen

- **Estado:** Aceptada
- **Fecha:** 2026-11-15
- **Complementado por:** ADR-0007 (los hallazgos se publican en el PR; los publica el orquestador, no los revisores)

## Contexto
Un agente revisor con permiso de edición tiende a "arreglar" lo que encuentra, ampliando el alcance y tomando decisiones que corresponden al usuario.

## Decisión
`revisor`, `revisor-seguridad`, `disenador-ux` y `arquitecto` tienen solo herramientas de lectura. Entregan reportes; el usuario elige qué aplicar y el `refactorizador` (o el `constructor` en modo ligero, ADR-0006) lo ejecuta con los tests como red de seguridad.

## Consecuencias
- ✅ El usuario controla qué cambia y por qué.
- ✅ Cada corrección queda trazada: hallazgo → decisión → cambio.
- ⚠️ Un paso más en el flujo (la pausa para elegir hallazgos).
