# ADR-0004: El equipo se instala dentro de cada proyecto

- **Estado:** Aceptada
- **Fecha:** 2026-11-16

## Contexto
Los proyectos se construirán en sesiones de Claude Code en la nube y no en un computador propio (el disponible es de la empresa y se quiere evitar cualquier duda sobre la titularidad de las creaciones). En la nube no se instala el plugin de forma persistente.

## Decisión
El script `instalar-en-proyecto.mjs` copia agentes, skills, documentación y el hook de lint dentro de `.claude/` de cada proyecto, quitando el prefijo ``. El repositorio my-software-factory sigue siendo la fuente única; los proyectos se actualizan con `--solo-equipo`.

## Alternativas consideradas
- **Solo plugin:** no disponible en sesiones en la nube.
- **Marketplace declarado en `.claude/settings.json` del proyecto:** depende de que la sesión tenga acceso al repositorio privado del marketplace y de la instalación automática; menos predecible.

## Consecuencias
- ✅ Cualquier sesión que abra el proyecto tiene el equipo completo, sin instalar nada.
- ✅ Cada proyecto queda fijado a una versión conocida del equipo (`.claude/factory/VERSION`).
- ⚠️ Las mejoras no llegan solas: hay que ejecutar `--solo-equipo` en cada proyecto.
