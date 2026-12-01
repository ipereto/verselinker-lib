# ADR-0010: Stack librería TypeScript en un repositorio por librería

- **Estado:** Aceptada
- **Fecha:** 2026-12-01

## Contexto
Hay código que se reutiliza entre proyectos (lógica pura de cálculo, utilidades). Las apps Expo no sirven para eso: una librería necesita su propia versión, su CI y su ritmo de cambio. Hay que decidir cómo se organiza, cómo se instala y qué forma tiene su salida.

## Decisión
- Stack `libreria-typescript`: **un repositorio por librería**, no un monorepo. npm no instala subcarpetas de un repo desde GitHub, y cada librería sube de versión a su ritmo. Si algún día hay muchas, el paso siguiente es publicarlas en npm con scope, sin cambiar código.
- Sin dependencias de ejecución. ESM. La API pública sale solo de `src/index.ts`; dependency-cruiser lo verifica.
- `dist/` se versiona, en el repo y en cada tag. Se instala con `npm install github:<usuario>/<repo>#vX.Y.Z` y se sirve por jsDelivr. `check:dist` falla si `dist/` no corresponde al código.
- Build con **tsdown**, que genera un solo `dist/index.js` y un `index.d.ts`. `tsc` no agrega `.js` a los imports relativos y eso rompe el navegador sin empaquetador.
- **TypeScript fijado en 6.0** (`~6.0.3`), porque typescript-eslint no soporta TypeScript 7.
- Versionado semántico con tags `vX.Y.Z`. `release.yml` comprueba que el tag coincida con `package.json` y crea el GitHub Release con las notas de `CHANGELOG.md`.
- El núcleo (agentes y flujo) no cambia (ADR-0002). Las rebanadas de una librería van por defecto en modo **completo** (ADR-0006).

## Alternativas consideradas
- **Monorepo de librerías:** npm no instala subcarpetas desde GitHub; todas compartirían versión y CI.
- **Publicar en npm desde el inicio:** exige cuenta y scope y un paso de publicación que hoy no hace falta. Queda como paso siguiente.
- **Solo `tsc`:** emite imports sin extensión que el navegador y Node ESM no resuelven.
- **No versionar `dist/`:** quien instala desde GitHub recibiría código sin compilar.
- **TypeScript 7:** typescript-eslint aún no lo soporta.

## Consecuencias
- ✅ Instalar y usar la librería no requiere npm ni registro: basta un tag de GitHub o una URL de jsDelivr.
- ✅ Un solo archivo de salida funciona en Node y en el navegador sin empaquetador.
- ✅ Cada librería tiene su versión, su CI y su CHANGELOG.
- ⚠️ Cada cambio de `src/` obliga a `npm run build` y a commitear `dist/`; los diffs de `dist/` son grandes y los revisa quien lo necesite.
- ⚠️ TypeScript queda en 6.0 hasta que typescript-eslint lo soporte; hay que revisarlo al actualizar herramientas.
- ⚠️ Con muchas librerías, hay muchos repos que mantener. El paso a npm con scope es la salida.
- ⚠️ Un tag publicado se considera inmutable: corregirlo exige una versión nueva.
