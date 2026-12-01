# Problemas comunes

## No aparecen los comandos `/...`
- Verifica la instalación con `/plugin` (debe figurar `factory` habilitado).
- Reinicia Claude Code después de instalar o actualizar.
- Si el repositorio es privado, comprueba que git tenga acceso: `git ls-remote https://github.com/<tu-usuario>/my-software-factory`.

## Un subagente no aplica los estándares
Los agentes cargan las skills `estandares-codigo` y `stack-<stack>` con el campo `skills:` de su frontmatter y, como respaldo, invocándolas con la herramienta Skill. Si notas que un agente las ignora:
- Pídele explícitamente: *"carga estandares-codigo antes de empezar"*.
- Revisa que `factory.json` tenga el `stack` correcto (debe coincidir con una skill `stack-<stack>`).

## El hook de lint no se ejecuta o falla siempre
- El hook necesita **Node.js** y un `factory.json` con `commands.lintFile`.
- Desactívalo temporalmente con `"hooks": { "lintOnEdit": false }` en `factory.json`.
- Si el linter falla por configuración (no por el código), corrige la configuración del linter.

## Los commits salen sin la coautoría de Claude, o con un autor equivocado
La fábrica deja al usuario como autor y a Claude como coautor (`Co-Authored-By: Claude <noreply@anthropic.com>`), para que el historial muestre qué se hizo con ayuda de IA. La plantilla incluye `.claude/settings.json` con `"includeCoAuthoredBy": true` y la regla está en el `CLAUDE.md` del proyecto. Si no se cumple:
- Revisa que tu configuración de usuario (`~/.claude/settings.json`) no tenga `"includeCoAuthoredBy": false`, porque puede ganarle a la del proyecto.
- Revisa en la documentación de Claude Code el nombre actual de la opción de atribución, por si cambió.
- Si el autor sale como `Claude` u otra identidad, configura la tuya en el repositorio: `git config user.name "<tu nombre>"` y `git config user.email "<id>+<usuario>@users.noreply.github.com"` (el correo noreply está en GitHub → Settings → Emails). En la nube esta configuración dura lo que dure la sesión.

## La sesión se llena y Claude "olvida" cosas
- Cierra la rebanada y empieza la siguiente en una sesión nueva (`/clear`).
- Todo lo importante está en archivos (backlog, SPEC, ADRs, CLAUDE.md), así que no se pierde.
- Compacta indicando qué conservar: `/compact conserva el alcance de la rebanada y los hallazgos aprobados`.

## `npm run verify` falla en una regla de arquitectura
Lee el nombre de la regla en la salida (por ejemplo `rebanadas-solo-por-index`) y su comentario en `.dependency-cruiser.cjs`. Lo normal es corregir el import. Si la excepción tiene sentido, regístrala en un ADR y ajusta la regla.

## jscpd marca duplicación en código generado
Agrega la ruta a `ignore` en `.jscpd.json`; no subas el umbral.

## Claude se salta subagentes (escribe el código o revisa él mismo)
Causas habituales y su arreglo (v0.5.0):
- **Se pidió la rebanada con palabras, sin el comando.** Antes de la 0.5.0 las skills `nueva-rebanada` y `cerrar-rebanada` solo se cargaban con el comando, así que Claude improvisaba sin el equipo. Desde la 0.5.0 se cargan solas; actualiza el equipo del proyecto con `--solo-equipo`.
- **El `CLAUDE.md` del proyecto no exige el equipo.** Algunos entornos (por ejemplo, los hilos de un proyecto de Claude) tienen como regla no usar subagentes salvo que `CLAUDE.md` o una skill lo pida. Copia en tu `CLAUDE.md` la sección "Cómo trabaja Claude en este proyecto (obligatorio)" de la plantilla.
- **Proyecto de Claude con coordinador e hilos:** pega en las instrucciones del proyecto el texto de [INSTRUCCIONES-PROYECTO.md](INSTRUCCIONES-PROYECTO.md).
- **Para comprobarlo:** al final de cada comando, Claude muestra el registro del equipo, y el PR tiene la sección "Equipo". Si falta, o dice que un paso se hizo sin su subagente, pídele que lo ejecute.

## Un agente hace algo que no le corresponde
Ajusta sus instrucciones o sus herramientas (`tools:`) en `plugins/factory/agents/<rol>.md` y publica una versión nueva. Ver [MEJORAR-EL-SISTEMA.md](MEJORAR-EL-SISTEMA.md).
