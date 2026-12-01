# verselinker-lib

> Proyecto construido con **my-software-factory**. Creado el 2026-12-01.

## Qué es
Librería que encuentra citas bíblicas en español dentro de un texto ("Juan 3:16", "1 Co 13:4-7", "Sal 23") y arma su enlace a la Reina-Valera de la Sociedad Bíblica Trinitaria (RV-SBT). Solo genera enlaces: no incluye ni muestra texto bíblico. La usa la app devocional (instalada desde GitHub con un tag) y páginas HTML por jsDelivr.

## Stack
- Librería TypeScript pura (ESM + tipos), sin dependencias de ejecución; corre en Node y en el navegador.
- Se instala desde GitHub con un tag de versión (`vX.Y.Z`); no se publica en npm.
- Comandos y configuración del flujo: ver `factory.json` (fuente de verdad para agentes y hooks).
- Convenciones del stack: skill `stack-libreria-typescript`. Estándares generales: skill `estandares-codigo`.

## Arquitectura
- Rebanadas verticales en `src/features/<rebanada>/` con `domain/`, `__tests__/`, `index.ts` y `SPEC.md`.
- `src/index.ts` es la API pública: solo reexporta desde el `index.ts` de cada rebanada.
- `src/shared/` (utilidades comunes) nunca importa de `src/features/`.
- `src/` (sin tests) no importa paquetes npm ni módulos `node:`.
- `dist/` se versiona: tras cambiar `src/`, `npm run build` y commit de `dist/`.
- Las reglas de dependencias se verifican con `npm run check:arch`.
- Decisiones de arquitectura: `docs/adr/`. Una decisión registrada en un ADR manda sobre los estándares generales.

## Cómo trabaja Claude en este proyecto (obligatorio)
Este proyecto usa el equipo de subagentes de my-software-factory (`.claude/agents/`). Esta sección es una **instrucción explícita de usar subagentes**.
- Todo cambio de código es una rebanada. Para empezar, carga y sigue paso a paso la skill `/nueva-rebanada`; para cerrar, `/cerrar-rebanada`. Hazlo aunque el usuario lo pida con sus palabras y no escriba el comando.
- Lanza con la herramienta de subagentes (`Agent`) a cada subagente que la skill indique para el modo de la rebanada. Tú orquestas: **no escribes tú el código, los tests, la SPEC ni las revisiones**.
- Solo omites un subagente si la skill lo permite para ese modo, y dices el motivo. El registro (quién corrió y quién se omitió) va en `docs/backlog.md` y en el PR.
- Si la herramienta de subagentes no está disponible, te detienes y lo dices; no haces tú su trabajo.

## Flujo de trabajo
- `/nueva-rebanada <descripción>` — planificar y construir.
- `/cerrar-rebanada` — tests, SPEC, revisión de código, refactor, commit y PR hacia `main`.
- `/revision-arquitectura` — cada 3 a 5 rebanadas.
- `/aprender <regla>` — convertir un comentario en regla permanente.
- Backlog: `docs/backlog.md`. Documentación: solo `SPEC.md` por rebanada y ADRs en `docs/adr/`.
- Modo por defecto: **completo** (la librería es lógica pura). Ver `.claude/docs/FLUJO.md`.
- Cada rebanada tiene criterios de aceptación (`C1`, `C2`…, formato EARS) aprobados antes de construir, en `docs/backlog.md`. Tests y SPEC se miden contra ellos (ADR-0008 del equipo).
- `npm run verify` bloquea también con advertencias del lint, y corre en GitHub en cada PR (`.github/workflows/verify.yml`).
- Publicar una versión: ver la skill del stack. Solo se hace cuando el usuario lo pide.

## Convenciones del proyecto
- Código (variables, funciones, tipos) en inglés; documentación y mensajes de error para humanos en español.
- Commits en formato Conventional Commits, en español: `feat(rebanada): ...`, `fix(...)`, `refactor(...)`, `docs(...)`, `chore(...)`.
- Autoría de commits: el autor es el usuario, con su correo *noreply* de GitHub (`<id>+<usuario>@users.noreply.github.com`), y Claude figura como coautor con la línea `Co-Authored-By: Claude <noreply@anthropic.com>` al final del mensaje.
- No firmar commits con llaves que no sean del usuario. No agregar marcas de herramientas de IA dentro del código ni de otros archivos del repositorio.

## Reglas del proyecto
<!-- /aprender agrega aquí las reglas nuevas. Una línea por regla, con su porqué. -->
- Cada rebanada se trabaja en su propia rama `rebanada/<nombre>`, creada desde `main` en `/nueva-rebanada`, y se cierra con un PR hacia `main` en `/cerrar-rebanada`; la revisión de arquitectura va en `rebanada/rev-arch-<AAAA-MM-DD>`, también con su PR; nunca se sube directo a `main`. Por qué: `main` solo recibe rebanadas cerradas, el cambio completo se revisa en un solo lugar y los commits intermedios quedan en la rama.
- Nunca se crea ni se sube un tag `vX.Y.Z` sin autorización explícita del usuario. Por qué: el tag dispara el release público y los proyectos que usan la librería se instalan desde ese tag.
- Todo cambio de `src/` termina con `npm run build` y el commit de `dist/`. Por qué: `dist/` es lo que consumen los demás proyectos y `check:dist` falla si no coincide con `src/`.
