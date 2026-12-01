# ADR-0001: Arquitectura por rebanadas verticales en una librería

- **Estado:** Aceptada
- **Fecha:** 2026-12-01
- **Rebanada:** general

## Contexto
La librería se construye con un equipo de subagentes de IA, entregando funcionalidades pequeñas. Debe ser reutilizable por otros proyectos: sin dependencias de ejecución, con una API pública pequeña y estable, y capaz de correr en Node y en el navegador.

## Decisión
- Cada funcionalidad vive en `src/features/<rebanada>/` (con `domain/`, `__tests__/`, `index.ts` y `SPEC.md`); lo común, en `src/shared/`.
- La API pública sale solo de `src/index.ts`, que únicamente reexporta desde el `index.ts` de cada rebanada. Lo que no se reexporta es privado.
- `src/` (sin tests) no importa paquetes npm ni módulos `node:`; las herramientas (TypeScript, Vitest...) son solo `devDependencies`.
- Las reglas se verifican con dependency-cruiser (`npm run check:arch`).
- `dist/` (ESM + tipos) se versiona y se reconstruye con `npm run build`; `npm run check:dist` falla si no está al día.

## Alternativas consideradas
- **Un solo `src/` plano:** simple al inicio, pero la API pública y los límites se erosionan al crecer.
- **Publicar en npm:** más ceremonia; la librería se instala desde GitHub con un tag de versión.

## Consecuencias
- ✅ Cada rebanada es fácil de entender, probar y delegar a un subagente.
- ✅ La librería no arrastra dependencias a quien la usa.
- ⚠️ Cada cambio en `src/` exige reconstruir y versionar `dist/`.
- ⚠️ Hay que vigilar que todo lo exportado sea intencional: cada export es un compromiso de versionado.
