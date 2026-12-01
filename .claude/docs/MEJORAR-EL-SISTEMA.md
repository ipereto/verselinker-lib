# Mejorar el sistema

my-software-factory está pensado para evolucionar con tus proyectos.

## Dónde se cambia cada cosa
| Quiero cambiar... | Archivo |
|---|---|
| Lo que hace un rol | `plugins/factory/agents/<rol>.md` |
| Los pasos del flujo | `plugins/factory/skills/<nueva-rebanada|cerrar-rebanada|...>/SKILL.md` |
| Los estándares generales | `plugins/factory/skills/estandares-codigo/SKILL.md` |
| Las convenciones de un stack | `plugins/factory/skills/stack-<stack>/SKILL.md` |
| La plantilla de proyecto | `plugins/factory/plantillas/<stack>/` |
| El lint automático | `plugins/factory/hooks/hooks.json` y `plugins/factory/scripts/` |
| Plantillas de SPEC o ADR | `plugins/factory/skills/cerrar-rebanada/plantillas/` |

## Ciclo de mejora
1. **Detecta:** un hallazgo que se repite, un paso que estorba, un agente que se confunde. Los proyectos acumulan propuestas en `docs/propuestas-plugin.md` (vía `/aprender`).
2. **Decide:** si el cambio es de fondo, escribe un ADR en `plugins/factory/docs/adr/`.
3. **Cambia:** edita los archivos en tu copia del repositorio `my-software-factory`. Puedes pedirle ayuda a Claude Code abriéndolo en esa carpeta.
4. **Versiona:** sube la versión en `plugin.json` y `marketplace.json` y anota el cambio en `CHANGELOG.md`.
5. **Publica:** commit y push al repositorio.
6. **Actualiza** en cada computador:
   ```
   /plugin marketplace update my-software-factory
   ```
   Luego reinicia Claude Code. Si no toma la nueva versión, desinstala y vuelve a instalar el plugin.

## Probar cambios sin publicarlos
Clona el repositorio y agrégalo como marketplace local:
```
/plugin marketplace add ./ruta/a/my-software-factory
/plugin install factory@my-software-factory
```
Prueba en un proyecto de ensayo y publica cuando funcione.

## Reglas para que el sistema no se degrade
- **Lo verificable va en herramientas**, no en texto: si una regla se puede chequear con un linter, ponla en el linter.
- **Instrucciones cortas y concretas.** Un agente con instrucciones de tres páginas obedece peor que uno con una página clara.
- **Un cambio a la vez**, probado en una rebanada real antes de publicarlo.
- **Si dos reglas chocan, una de las dos sobra.** Resuélvelo con un ADR.
