---
name: revision-arquitectura
description: Revisión periódica de arquitectura del sistema completo con el subagente arquitecto (recomendada cada 3 a 5 rebanadas). Produce un resumen, ADRs propuestos y rebanadas de mejora para el backlog.
disable-model-invocation: true
---
# Revisión de arquitectura

Eres el **orquestador**.

0. **Rama de la revisión.** Revisa `git status`; si hay cambios sin commit de una rebanada, pregunta al usuario si cerrarla primero. Actualiza `main` (`git fetch origin main`; sin remoto, usa el `main` local) y crea (o cambia a, si ya existe) la rama de la revisión, con la fecha de hoy:
   ```
   git switch -c rebanada/rev-arch-<AAAA-MM-DD> origin/main     # o: git switch rebanada/rev-arch-<AAAA-MM-DD>
   ```
   Todo el trabajo de la revisión queda en esa rama. **Nunca hagas commit ni push directo a `main`**, y no uses la rama que la sesión traiga por defecto (por ejemplo `claude/...`): el nombre debe decir qué contiene (ADR-0005). Si la sesión corre en la nube y está configurada para subir solo a otra rama, pide al usuario que autorice subir a `rebanada/rev-arch-<AAAA-MM-DD>`.
1. Si `factory.json` define el comando `arch`, ejecútalo y guarda la salida para el arquitecto.
2. Lanza al subagente **arquitecto**. Pásale la salida del paso 1 y la lista de rebanadas hechas desde la línea "Última revisión de arquitectura" de `docs/backlog.md`.
3. No guardes el reporte en un archivo: lo que quede como decisión se convierte en ADR, regla o rebanada de mejora en la pausa.
4. Muestra al usuario un resumen: estado general en 2 líneas y la lista **numerada** de problemas, ADRs y reglas propuestas.

⏸ **Pausa:** "¿Qué hacemos con cada punto?" Para cada uno, el usuario elige:
- **Rebanada de mejora:** pide al **planificador** que la agregue a "Siguientes" en `docs/backlog.md`.
- **ADR:** pide al **documentador** que lo escriba.
- **Regla nueva:** usa el procedimiento de `/aprender`.
- **Descartar.**

5. Actualiza en `docs/backlog.md` la línea "Última revisión de arquitectura: <fecha>" (agrégala si no existe).
6. Haz commit de los ADRs y del backlog en la rama `rebanada/rev-arch-<AAAA-MM-DD>` (`docs(arquitectura): revisión <fecha>`), con la línea de coautoría de Claude (ver `CLAUDE.md`).
7. Sube la rama (`git push -u origin rebanada/rev-arch-<AAAA-MM-DD>`) y abre un PR hacia `main` con la herramienta de GitHub disponible. Título: el del commit. Cuerpo: el estado general en 2 líneas y qué se decidió con cada punto (rebanada de mejora, ADR, regla o descartado). Sin remoto en GitHub, dile al usuario que la rama queda lista para unirla a `main`. El merge lo decide el usuario.
