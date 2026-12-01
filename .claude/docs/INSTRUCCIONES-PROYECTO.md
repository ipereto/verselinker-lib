# Instrucciones para pegar en un proyecto de Claude

Si trabajas una app desde un **proyecto de Claude** (claude.ai, con un coordinador que abre hilos para cada tarea), el coordinador y los hilos siguen las instrucciones del proyecto. Por defecto, esos hilos **no usan subagentes** salvo que algo se lo pida explícitamente, y por eso pueden saltarse al equipo de la factory.

Pega este texto en las instrucciones del proyecto (configuración del proyecto → instrucciones). Hazlo en cada proyecto que use la factory.

```text
Este repositorio usa my-software-factory (equipo de subagentes en .claude/agents y flujo en .claude/skills). Esta es una instrucción explícita de usar subagentes.

1. Todo cambio de código se hace como rebanada. Para empezarla, carga y sigue al pie de la letra la skill nueva-rebanada; para cerrarla, la skill cerrar-rebanada. Hazlo aunque yo no escriba el comando.
2. Lanza con la herramienta Agent cada subagente que la skill indique para el modo de la rebanada (planificador, tester, disenador-ux, constructor, documentador, revisor, revisor-seguridad, refactorizador). Tú orquestas: no escribas tú el código, los tests, la SPEC ni las revisiones.
3. Solo omite un subagente si la skill lo permite para ese modo, y dime el motivo en una línea.
4. Al terminar cada skill, muéstrame el registro del equipo: qué subagentes corrieron y cuáles se omitieron y por qué. El PR lo incluye en su sección "Equipo".
5. Si la herramienta de subagentes no está disponible o falta un subagente en .claude/agents, detente y avísame. No hagas tú su trabajo.
6. Cada hilo trabaja una sola rebanada, en su rama rebanada/<nombre>, con PR hacia main. El merge lo hago yo.
7. Si los plugins de diseño de Anthropic (frontend-design y design) están disponibles, el equipo los usa como indica .claude/docs/DISENO.md.
```

## Qué más hace falta en cada proyecto
1. **Actualizar el equipo** a la versión 0.5.0 o superior (ver [NUBE.md](NUBE.md), "Actualizar el equipo en un proyecto").
2. **Agregar a `CLAUDE.md`** la sección "Cómo trabaja Claude en este proyecto (obligatorio)" de la plantilla, antes de "Flujo de trabajo". `--solo-equipo` no toca tu `CLAUDE.md`, así que este paso es aparte.
3. Comprobar en la siguiente rebanada que aparece el registro del equipo.
