---
name: stack-libreria-typescript
description: Convenciones del stack librería TypeScript pura y reutilizable para my-software-factory - estructura, API pública y semver, cero dependencias de ejecución, errores, pruebas con Vitest, build a dist/, publicación por tag y consumo desde otros proyectos. Cárgala junto con estandares-codigo en proyectos con "stack" igual a "libreria-typescript".
---
# Stack: librería TypeScript

Complementa `estandares-codigo`. Si un ADR del proyecto dice otra cosa, manda el ADR.

## Estructura
```
src/
  index.ts                   # API pública: SOLO reexporta
  features/<rebanada>/
    domain/                  # TS puro: tipos y funciones
    __tests__/
    index.ts                 # lo que la rebanada ofrece al resto
    SPEC.md
  shared/                    # utilidades comunes (nunca importa de features)
  __tests__/                 # pruebas de la API pública (importan '../index')
dist/                        # ESM + .d.ts generados; SE VERSIONA
```
- Importa sin extensión (`'./greet'`). Entre carpetas, rutas relativas.

## API pública y semver
- Lo que sale de `src/index.ts` es el contrato; lo demás es privado.
- Exporta lo mínimo. Cada export nuevo es un compromiso.
- **Mayor (X):** quitar o renombrar un export, cambiar firmas o tipos, o el resultado de una función de forma incompatible.
- **Menor (Y):** agregar exports o parámetros opcionales.
- **Parche (Z):** corregir un error sin cambiar la API.
- Mientras la versión sea 0.x, un cambio menor puede romper; avísalo en el CHANGELOG.

## Sin dependencias de ejecución
- `src/` no importa paquetes npm ni `node:*` (`check:arch` lo bloquea): debe correr en Node y en el navegador.
- `package.json` solo tiene `devDependencies`. Si una rebanada necesita algo de afuera, escríbelo o pídelo por parámetro.
- Nada de `window`, `document` ni `process` en `src/`. Los tipos de DOM/Node no están cargados (`types: []`).

## Errores
- Entrada inválida: lanza `Error` con mensaje que diga qué pasó y cómo corregirlo. Para casos esperados, devuelve un resultado tipado (`{ ok: true, value } | { ok: false, error }`).
- Nunca tragues errores. Documenta con TSDoc qué lanza cada función exportada.

## Tests
- Vitest, en `__tests__/` junto a la rebanada (`*.test.ts`). Dominio: funciones puras, sin mocks.
- En `src/__tests__/` solo se verifica que cada export público exista y sea del tipo esperado (importando `'../index'`); el comportamiento se prueba en la rebanada (estandares-codigo §8). La plantilla trae una prueba mínima que comprueba que `src/index.ts` se importa.
- Modo por defecto de las rebanadas: **completo** (es lógica pura; sin interfaz ni diseño).

## Build (`dist/`)
- `npm run build` usa **tsdown**: empaqueta todo en un solo `dist/index.js` (ESM) y un `dist/index.d.ts`.
- Por qué no solo `tsc`: tsc no agrega la extensión `.js` a los imports relativos, y sin ella el navegador (sin empaquetador) y Node ESM no los resuelven. Un solo archivo no tiene imports relativos y deja escribir el código sin extensiones.
- `dist/` se versiona porque se instala desde GitHub. `npm run check:dist` compara `dist/` antes y después de construir y falla si algo cambió (no depende de git): tras tocar `src/`, `npm run build` y commit de `dist/` junto con el código.

## Publicar una versión
Solo cuando el usuario lo pide; el push del tag lo autoriza él.
1. En una rama `rebanada/<nombre>` (o `rebanada/release-X.Y.Z`): pasa `## [Sin publicar]` de `CHANGELOG.md` a `## [X.Y.Z] — AAAA-MM-DD` y sube `version` en `package.json`.
2. `npm run build` y commit de `dist/` junto con el código.
3. PR, `verify` en verde y merge a `main`.
4. Desde `main` actualizado: `git tag vX.Y.Z` y `git push origin vX.Y.Z`.
5. `release.yml` corre verify, comprueba que el tag sea `v` + `version` y crea el GitHub Release con las notas del CHANGELOG.

## Cómo la consumen otros proyectos
- Node o bundler: `npm install github:<usuario>/<repo>#vX.Y.Z` y `import { algo } from '<nombre>'`.
- HTML sin empaquetador: `import { algo } from 'https://cdn.jsdelivr.net/gh/<usuario>/<repo>@vX.Y.Z/dist/index.js'`.
- Fija siempre un tag, nunca `main`.

## Comandos (definidos en factory.json)
- `npm run build` — genera `dist/`
- `npm run verify` — typecheck + lint + arquitectura + duplicación + tests + dist al día
