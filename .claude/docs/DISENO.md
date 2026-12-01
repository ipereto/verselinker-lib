# Plugins de diseño de Anthropic

El equipo puede apoyarse en dos plugins oficiales de Anthropic para la parte visual y de experiencia. **Son opcionales:** si no están disponibles, cada agente sigue con su propia lista de revisión y el flujo funciona igual (ADR-0009).

| Plugin | Qué aporta | Skills |
|---|---|---|
| **frontend-design** | Dirección visual con intención (paleta, tipografía, composición) para que la app no parezca una plantilla | `frontend-design:frontend-design` |
| **design** | Revisión y oficio de diseño | `design:accessibility-review`, `design:design-critique`, `design:ux-copy`, `design:design-system`, `design:design-handoff`, `design:user-research`, `design:research-synthesis` |

## Dónde entra cada skill en el flujo

| Momento | Quién | Skill | Para qué |
|---|---|---|---|
| Primera rebanada con pantallas (o cuando pidas cambiar el look) | **disenador-ux**, modo DIRECCION | `frontend-design` | Propone la identidad visual como **valores de tokens** para `src/shared/theme/`; tú la apruebas y se registra en un ADR del proyecto |
| `/nueva-rebanada`, paso de flujo UX | **disenador-ux**, modo FLUJO | `design:ux-copy` y, en pantallas complejas, `design:design-handoff` | Textos de botones, errores y estados vacíos; especificación de estados, tamaños de pantalla y casos límite |
| Construcción de interfaz | **constructor** | `frontend-design` | Decisiones visuales **dentro** de los tokens del tema: jerarquía, espaciado, tipografía, composición |
| `/cerrar-rebanada`, revisión UX | **disenador-ux**, modo REVISION | `design:accessibility-review`, `design:design-critique`, `design:ux-copy` | Auditoría WCAG 2.1 AA, crítica de jerarquía y consistencia, revisión de textos. Los hallazgos se publican en el PR como `[UX]` |
| `/revision-arquitectura` | **arquitecto** | `design:design-system` | Auditoría del sistema de diseño: valores sueltos, componentes duplicados, nombres inconsistentes |
| Antes de planificar (cuando traes entrevistas, encuestas o comentarios de usuarios) | **orquestador** | `design:research-synthesis`, `design:user-research` | Convertir la investigación en temas y prioridades que el **planificador** usa para proponer rebanadas |

### La regla que manda
**El sistema de diseño del proyecto gana.** `frontend-design` empuja a tomar decisiones visuales arriesgadas; en la factory eso se canaliza así:
- La identidad (colores, tipografías, radios, espaciado) vive **solo** en `src/shared/theme/`. Se decide una vez (modo DIRECCION), con tu aprobación y un ADR.
- En cada rebanada, el constructor usa `frontend-design` para componer bien **con** esos tokens, no para inventar colores o fuentes sueltas. Si de verdad hace falta un token nuevo, lo agrega al tema y lo reporta como decisión.
- Accesibilidad sobre estética: si una elección visual no pasa contraste o tamaño táctil, se cambia la elección.

## Cómo se activan (y cómo replicarlos)

### En la nube (claude.ai/code)
Los plugins que tienes activados en tu cuenta de Claude se cargan solos en cada sesión, también en los proyectos creados con la factory. No hay que agregar nada al repositorio de la app.

Para comprobarlo, pregunta en una sesión: *"¿Tienes las skills `frontend-design:frontend-design` y `design:accessibility-review`?"*. Si no aparecen, actívalos en tu cuenta de Claude (directorio de plugins) y abre una sesión nueva.

### En un computador propio
```
/plugin marketplace add anthropics/claude-plugins-official
/plugin install frontend-design@claude-plugins-official
/plugin marketplace add anthropics/knowledge-work-plugins
/plugin install design@knowledge-work-plugins
```

### Replicarlos en otros proyectos, entornos o personas
| Situación | Qué hacer |
|---|---|
| Otro proyecto tuyo en la nube | Nada: los plugins están en tu cuenta y se cargan en todas tus sesiones. Solo actualiza el equipo del proyecto (`instalar-en-proyecto.mjs . --solo-equipo`) para que sus agentes sepan usarlos. |
| Otro entorno de la nube (otra configuración de red o de variables) | Nada en cuanto a las skills. Si quieres los conectores (Figma…), habilita sus dominios en el acceso a red de ese entorno. |
| Otra persona que trabaja en tus proyectos | Que active `frontend-design` y `design` en su propia cuenta de Claude (nube) o los instale con los comandos de arriba (computador). Los plugins son por cuenta, no por repositorio. |
| Un computador nuevo | Los cuatro comandos de arriba, una vez por computador. |
| Fijarlos en un repositorio que solo se usa en computadores | Agrega el bloque de abajo a `.claude/settings.json` del proyecto: Claude Code ofrecerá instalarlos al abrir la carpeta. No lo hagas en proyectos que usas en la nube (ver el porqué más abajo). |

```json
{
  "extraKnownMarketplaces": {
    "claude-plugins-official": { "source": { "source": "github", "repo": "anthropics/claude-plugins-official" } },
    "knowledge-work-plugins": { "source": { "source": "github", "repo": "anthropics/knowledge-work-plugins" } }
  },
  "enabledPlugins": {
    "frontend-design@claude-plugins-official": true,
    "design@knowledge-work-plugins": true
  }
}
```

Para comprobar en cualquier sesión que quedaron: *"¿Tienes las skills `frontend-design:frontend-design` y `design:accessibility-review`?"*

### Por qué no se declaran en `.claude/settings.json` del proyecto
Se podrían declarar con `extraKnownMarketplaces` y `enabledPlugins`, pero en la nube ya llegan desde la cuenta: declararlos otra vez haría que cada sesión descargue dos marketplaces más y podría duplicar las skills. Por eso la factory solo los **usa si están**, y no los instala (ADR-0009).

## Conectores del plugin `design` (Figma, Linear, Notion, Slack…)
El plugin trae conectores MCP a herramientas externas. **No hacen falta** para el flujo: las skills trabajan con el código, las capturas de pantalla y las descripciones que les pasa el orquestador.

En la nube, el acceso a red del entorno suele bloquear esos servicios (verás errores como "Proxy refused to open a tunnel" al iniciar la sesión). Es normal y no afecta al equipo. Si algún día quieres revisar diseños de Figma, habilita `mcp.figma.com` en el acceso a red del entorno y conecta Figma en tu cuenta.

## Capturas de pantalla
La auditoría de accesibilidad y la crítica de diseño son mucho mejores con capturas. En `/cerrar-rebanada` el orquestador las pide o las toma (Playwright, tamaño de teléfono y de escritorio) y se las pasa al disenador-ux. Sin capturas, la revisión se limita al código y lo dice.
