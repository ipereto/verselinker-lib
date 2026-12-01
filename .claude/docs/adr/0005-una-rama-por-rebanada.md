# ADR-0005: Una rama por rebanada, cerrada con un PR

- **Estado:** Aceptada
- **Fecha:** 2026-11-21

## Contexto
En mesaviva, la primera rebanada (ver-menu-mesa) se trabajó directo en `main` y dejó ahí 9 commits intermedios, algunos exigidos por el hook que no deja cambios sin commit. `main` mezclaba trabajo a medio hacer con rebanadas cerradas, y no había un solo lugar donde revisar el cambio completo.

## Decisión
Cada rebanada se trabaja en su propia rama `rebanada/<nombre>`:
- `/nueva-rebanada` la crea desde `main` actualizado en cuanto el usuario aprueba el alcance (el planificador ya fijó el nombre).
- `/cerrar-rebanada` hace el commit final en esa rama, la sube y abre un PR hacia `main` con el resumen, enlaces a SPEC, ADRs y reportes, la verificación y los pendientes.
- `/revision-arquitectura` sigue la misma regla con la rama `rebanada/rev-arch-<AAAA-MM-DD>` y su propio PR (agregado en 0.5.1: sin una rama indicada, cada sesión improvisaba y en la nube quedaban ramas `claude/...` sin nombre legible).
- Nunca se hace commit ni push directo a `main`. El merge lo decide el usuario.

La regla queda también en "Reglas del proyecto" de la plantilla de `CLAUDE.md`.

## Alternativas consideradas
- **Seguir en `main`:** más simple, pero `main` se llena de commits intermedios y no hay revisión del cambio completo.
- **Rama por rebanada sin PR (merge local):** ordena el historial, pero pierde el punto único de revisión y el registro en GitHub.

## Consecuencias
- ✅ `main` solo recibe rebanadas cerradas y verificadas.
- ✅ Cada rebanada se revisa completa en su PR, con enlaces a su documentación.
- ⚠️ Un paso más para el usuario: hacer el merge del PR antes de empezar la siguiente rebanada.
- ⚠️ En sesiones en la nube configuradas para subir a una sola rama, hay que autorizar la subida a `rebanada/<nombre>`.
- ⚠️ Los proyectos existentes reciben las skills con `--solo-equipo`, pero su `CLAUDE.md` no se toca: la regla se agrega a mano (o con `/aprender`).
