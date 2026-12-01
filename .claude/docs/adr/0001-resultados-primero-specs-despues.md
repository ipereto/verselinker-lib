# ADR-0001: Resultados primero, specs después, en cada rebanada

- **Estado:** Aceptada, matizada por ADR-0008 (los criterios de aceptación se fijan antes de construir)
- **Fecha:** 2026-11-15

## Contexto
El spec-driven development estricto (por ejemplo, con Kiro) obliga a escribir requisitos y diseño antes de ver algo funcionando, justo cuando menos se sabe del problema. El vibe coding, en el otro extremo, entrega rápido pero acumula código inconsistente y sin documentación.

## Decisión
Trabajar por rebanadas verticales con un ciclo corto: construir y validar con el usuario, luego fijar con tests, derivar la SPEC del código, registrar decisiones en ADRs, revisar y refactorizar. La arquitectura se revisa de forma global cada 3 a 5 rebanadas.

## Alternativas consideradas
- **Spec-first:** demasiada ceremonia antes de ver resultados.
- **Vibe coding:** rápido, pero la deuda crece hasta forzar reescrituras.
- **Refactor solo al final:** con IA el desorden crece muy rápido y "el final" no llega.

## Consecuencias
- ✅ Resultados inmediatos y documentación que describe la realidad.
- ✅ La deuda técnica se paga en cuotas pequeñas.
- ⚠️ Requiere disciplina para cerrar cada rebanada antes de abrir otra.
