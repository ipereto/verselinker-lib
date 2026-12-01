# ADR-0007: La revisión se publica en el PR y se responde ahí

- **Estado:** Aceptada
- **Fecha:** 2026-11-21 (integrada el 2026-11-26)
- **Complementa:** ADR-0003 (revisores solo lectura), ADR-0005 (una rama por rebanada) y ADR-0006 (documentación mínima: el PR reemplaza a `reports/`)

## Contexto
Desde ADR-0005 cada rebanada se cierra con un PR, pero los hallazgos de la revisión solo quedaban en `reports/` (que ADR-0006 eliminó). El usuario revisa el cambio en GitHub y quiere ver ahí cada hallazgo junto a su línea, comentar él mismo y que el equipo responda o ajuste el código. Además, en mesaviva el revisor general tuvo que cubrir la seguridad del SQL y los permisos, que no es su especialidad, en un producto que guarda datos de varios restaurantes en una base compartida.

## Decisión
- **Nuevo subagente `revisor-seguridad`** (solo lectura). `/cerrar-rebanada` lo lanza cuando la rebanada toca datos, permisos o secretos.
- **El PR se abre en borrador antes de revisar.** Los revisores (código, UX y seguridad) siguen siendo de solo lectura (ADR-0003): entregan hallazgos con `ruta:línea`, y **el orquestador** los publica como comentarios en esas líneas del PR. No se guardan reportes en archivos: el PR es el registro de la revisión.
- **Se atienden dos fuentes:** los hallazgos que el usuario aprueba en la pausa y los comentarios que el usuario deja en el PR desde GitHub. Antes de corregir, el orquestador lee los comentarios nuevos del PR y los suma a la lista, confirmando con el usuario los que sean ambiguos.
- **Cada comentario recibe respuesta en su hilo:** "Aplicado en `<commit>`" (el refactorizador o, si el cambio es grande, el constructor hizo el cambio) o "No se aplica: <motivo>" (con el ADR si lo hubo). Al terminar, el PR pasa a listo para revisar. El merge sigue siendo del usuario.

## Alternativas consideradas
- **Dar a los revisores permiso para comentar en GitHub:** rompe ADR-0003 y exige credenciales en cada subagente; el orquestador ya tiene acceso.
- **Solo reportes en `reports/` o en la conversación:** el usuario tendría que cruzar el reporte con el diff a mano, y sus comentarios en GitHub no llegarían al equipo.
- **Atender automáticamente todo comentario sin pausa:** más rápido, pero el usuario pierde la decisión sobre qué cambia.

## Consecuencias
- ✅ El PR es el lugar único de revisión: hallazgo, decisión y cambio quedan en el mismo hilo.
- ✅ El usuario puede revisar y pedir cambios desde GitHub, también desde el teléfono.
- ✅ La seguridad de datos tiene un revisor especializado.
- ⚠️ El cierre necesita una herramienta de GitHub (MCP o `gh`). Sin ella, los hallazgos se muestran en la conversación y su resumen va en el cuerpo del PR (o en el mensaje al usuario si no hay PR).
- ⚠️ El historial del PR tiene más commits (uno por ronda de correcciones). Se puede fusionar con *squash*.
- ⚠️ Comentar en las líneas del PR solo funciona con líneas que cambian en el PR. Los hallazgos fuera del diff van como comentario general.
