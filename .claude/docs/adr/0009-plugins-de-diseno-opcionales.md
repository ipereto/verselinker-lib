# ADR-0009: Los plugins de diseño de Anthropic se usan si están, sin depender de ellos

- **Estado:** Aceptada
- **Fecha:** 2026-11-28
- **Complementa:** ADR-0003 (revisores solo lectura), ADR-0004 (equipo dentro del proyecto para la nube) y ADR-0007 (revisión publicada en el PR)

## Contexto
Anthropic publica dos plugins que cubren justo lo que el equipo hace con criterios propios y breves: `frontend-design` (dirección visual) y `design` (auditoría de accesibilidad WCAG 2.1 AA, crítica de diseño, textos de interfaz, auditoría del sistema de diseño, especificación para desarrollo e investigación con usuarios). El usuario los tiene activados en su cuenta, y en la nube se cargan solos en cada sesión. Las apps hechas con la factory tendían a verse como la plantilla, y la revisión UX dependía de una lista de cinco puntos.

## Decisión
- **Se usan por nombre, de forma opcional.** `disenador-ux`, `constructor` y `arquitecto` invocan las skills con la herramienta `Skill` cuando existen; si no, siguen con su lista propia y lo dicen en una línea.
- **No se copian ni se instalan desde la factory.** No se vendorizan (tienen su propia licencia y se actualizan solos) ni se declaran en `.claude/settings.json` del proyecto: en la nube llegan desde la cuenta, y en un computador propio se instalan con `/plugin install` (ver `docs/DISENO.md`).
- **El sistema de diseño del proyecto manda.** `frontend-design` decide la identidad una vez (modo DIRECCION del `disenador-ux`, con aprobación del usuario y un ADR del proyecto) y la deja en `src/shared/theme/`. Después, el constructor lo usa para componer con esos tokens, no para inventar estilos sueltos.
- **Nada cambia en los roles:** el `disenador-ux` sigue sin editar archivos y sus hallazgos siguen publicándose en el PR como `[UX]` por el orquestador.

## Alternativas consideradas
- **Declararlos en `enabledPlugins` del proyecto:** funcionaría en un computador propio, pero en la nube duplicaría lo que ya trae la cuenta y obligaría a descargar dos marketplaces en cada sesión.
- **Copiar sus skills dentro de la ** quedarían desactualizadas y mezclaríamos contenido con otra licencia.
- **Hacerlos obligatorios:** un proyecto sin ellos quedaría bloqueado por algo que solo mejora la calidad.

## Consecuencias
- ✅ Revisión de accesibilidad y diseño más profunda sin agentes nuevos ni pasos nuevos.
- ✅ Apps con identidad propia, decidida una vez y aplicada siempre con tokens.
- ✅ Sin los plugins, el flujo es el mismo de la v0.4.
- ⚠️ La calidad de la revisión UX varía según si los plugins están activos. El reporte del `disenador-ux` dice qué skills usó.
- ⚠️ Los conectores del plugin `design` (Figma, Linear…) suelen estar bloqueados por la red del entorno en la nube. No se usan en el flujo.
