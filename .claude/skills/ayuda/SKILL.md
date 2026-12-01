---
name: ayuda
description: Responde preguntas sobre cómo usar my-software-factory (el equipo de subagentes, el flujo de rebanadas, cómo pedir cambios, agregar stacks o mejorar el sistema) leyendo la guía del plugin.
argument-hint: "[tu pregunta]"
---
# Ayuda de my-software-factory

Pregunta: **$ARGUMENTS**

La documentación completa está en la carpeta `docs/` del plugin: desde el directorio de esta skill, en `../../docs/`.

| Tema | Archivo |
|---|---|
| Trabajar en la nube (claude.ai/code) | `NUBE.md` |
| Instalación y uso diario | `GUIA-DE-USO.md` |
| El ciclo de rebanadas | `FLUJO.md` |
| Roles del equipo | `EQUIPO.md` |
| Pedir cambios, descartar, rechazar hallazgos | `PEDIR-CAMBIOS.md` |
| Plugins de diseño de Anthropic (frontend-design, design) | `DISENO.md` |
| Instrucciones para un proyecto de Claude (coordinador e hilos) | `INSTRUCCIONES-PROYECTO.md` |
| Agregar un stack nuevo | `NUEVO-STACK.md` |
| Mejorar agentes, skills y estándares | `MEJORAR-EL-SISTEMA.md` |
| Problemas frecuentes | `PROBLEMAS-COMUNES.md` |
| Decisiones sobre el sistema | `adr/` |

## Cómo responder
1. Lee solo el archivo (o los dos) relevantes para la pregunta.
2. Responde en español, breve y con el comando exacto a usar cuando aplique.
3. Si el proyecto tiene el equipo instalado en `.claude/` (sesiones en la nube), los comandos van sin el prefijo ``.
4. Si la pregunta está vacía, muestra un resumen de los comandos disponibles:
   - `/iniciar-proyecto` — crea un proyecto nuevo desde una plantilla
   - `/nueva-rebanada <descripción>` — planifica y construye una funcionalidad
   - `/cerrar-rebanada` — tests, spec, PR hacia main con la revisión comentada en él
   - `/revision-arquitectura` — revisión global (cada 3–5 rebanadas)
   - `/aprender <regla>` — convierte un comentario en regla permanente
   - `/vista-previa [web|android]` — publica una vista previa (útil en la nube)
   - `/ayuda <pregunta>` — esta ayuda
5. Si la guía no cubre la pregunta, dilo y responde con tu mejor criterio, aclarando que no está documentado.
