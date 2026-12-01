# ADR-0002: Núcleo agnóstico al stack y capa de stack enchufable

- **Estado:** Aceptada
- **Fecha:** 2026-11-15

## Contexto
Se empieza con Expo, pero en el futuro se construirán aplicaciones en otros stacks. No se quiere duplicar el equipo ni el flujo por cada tecnología.

## Decisión
- El **núcleo** (agentes, flujo, estándares generales, hook) no conoce ningún stack.
- Cada stack aporta una **skill** `stack-<nombre>` y una **plantilla** en `plantillas/<nombre>/`.
- El **contrato** entre ambos es `factory.json` en la raíz de cada proyecto: declara el stack y los comandos (`test`, `lint`, `lintFile`, `verify`...). Agentes y hooks solo usan esos comandos.

## Alternativas consideradas
- **Un plugin por stack:** duplica agentes y flujo; las mejoras habría que replicarlas.
- **Comandos en CLAUDE.md:** legibles para los agentes, pero no para los hooks (que no interpretan Markdown).

## Consecuencias
- ✅ Agregar un stack no toca agentes ni flujo.
- ✅ Los hooks funcionan igual en cualquier stack.
- ⚠️ Cada proyecto debe mantener `factory.json` al día si cambia sus scripts.
