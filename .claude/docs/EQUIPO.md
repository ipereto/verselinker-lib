# El equipo

| Rol | Cuándo actúa | Puede editar | Produce |
|---|---|---|---|
| **Orquestador** (sesión principal) | Siempre; sigue las skills del flujo | Sí | Coordinación, commits |
| **planificador** | Inicio de rebanada | Solo `docs/backlog.md` | Alcance, criterios de aceptación y backlog |
| **disenador-ux** | Una vez por proyecto (dirección visual), antes (flujo) y después (revisión) | **No** | Identidad visual en tokens, flujo, estados y textos, revisión de experiencia y accesibilidad |
| **constructor** | Construcción, cambios pedidos y correcciones en modo ligero | Código de la rebanada | Funcionalidad funcionando, tests del dominio en verde |
| **tester** | Antes de construir (dominio, modo completo) y al cerrar | Solo tests | Tests desde los criterios de aceptación, bugs encontrados |
| **documentador** | Al cerrar, `/aprender`, decisiones | Solo `.md` | `SPEC.md` y ADRs (nada más) |
| **revisor** | Al cerrar | **No** | Reporte de hallazgos de código |
| **revisor-seguridad** | Al cerrar, si la rebanada toca datos, permisos o secretos | **No** | Reporte de hallazgos de seguridad |
| **refactorizador** | Al cerrar, si hay hallazgos aprobados (modo completo) | Código | Correcciones con tests en verde |
| **arquitecto** | Cada 3–5 rebanadas | **No** | Revisión global, ADRs y reglas propuestas |

## Por qué algunos no pueden editar
Los revisores (código y seguridad), el diseñador UX y el arquitecto **solo leen**. Así no "arreglan" cosas por su cuenta: proponen, y tú decides. Sus reportes no se guardan en archivos: al cerrar una rebanada, el orquestador publica cada hallazgo como comentario en el PR y responde ahí lo que se aplicó (ADR-0007).

## Modelos
Cada agente usa el modelo **más económico que hace bien su trabajo**. Lo declara en el frontmatter (`model:`), y el orquestador lo sube a `opus` solo donde hace falta razonar más.

| Agente | Modelo base | Sube a `opus` cuando... |
|---|---|---|
| planificador | `sonnet` | — |
| disenador-ux | `sonnet` | — |
| constructor | `sonnet` | rebanada en modo completo que toca cálculos, datos o servicios externos |
| tester | `sonnet` | — |
| documentador | `haiku` | — |
| revisor | `sonnet` | rebanada en modo completo que toca cálculos, datos o servicios externos |
| revisor-seguridad | `opus` | (siempre: solo se lanza en rebanadas que tocan datos, permisos o secretos) |
| refactorizador | `sonnet` | — |
| arquitecto | `opus` | (siempre: revisión global, poco frecuente) |

- Para tareas mecánicas sueltas (buscar archivos, renombrar, mover textos) el orquestador puede lanzar un agente con `model: haiku`.
- La sesión principal (el orquestador) usa el modelo que elijas al abrir Claude Code; `sonnet` alcanza para coordinar el modo ligero.
- Puedes cambiar el modelo base en `plugins/factory/agents/<rol>.md` (o en `.claude/agents/<rol>.md` dentro de un proyecto). Ver ADR-0006.

## Qué lee cada agente
Todos leen `CLAUDE.md` y `factory.json` del proyecto. Los que escriben o revisan código cargan además las skills `estandares-codigo` y `stack-<stack>`.

## Plugins de diseño de Anthropic
Si están disponibles, `disenador-ux`, `constructor` y `arquitecto` usan las skills de los plugins `frontend-design` y `design` (accesibilidad WCAG, crítica de diseño, textos, sistema de diseño). Son opcionales: sin ellos cada agente usa su lista propia. Qué skill entra en qué momento y cómo activarlos: [DISENO.md](DISENO.md) (ADR-0009).

## Ver y probar los agentes
- `/agents` en Claude Code lista los subagentes instalados.
- Puedes invocar uno directamente: *"Usa el subagente revisor para revisar src/features/registrar-cliente"*.
