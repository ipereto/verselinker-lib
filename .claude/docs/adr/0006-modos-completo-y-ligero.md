# ADR-0006: Modos completo y ligero, documentación mínima y modelo por agente

- **Estado:** Aceptada
- **Fecha:** 2026-11-26

## Contexto
En devocional, después de seis rebanadas, el flujo completo en cada cambio había dejado más de 580 pruebas (muchas repetidas por color, año o capa, o de estilos), un reporte de revisión por rebanada en `reports/` y casi todos los agentes con `model: inherit`, es decir, con el mismo modelo de la sesión principal (normalmente el más caro). Los cambios visuales pequeños pasaban por los ocho pasos igual que un cálculo delicado. Todo eso gastaba créditos sin proteger más.

## Decisión
1. **Dos modos por rebanada**, elegidos en la pausa del alcance y anotados en `docs/backlog.md`:
   - **Completo** para cálculos, datos, autenticación, reglas de seguridad o servicios externos, o cambios grandes: el flujo de siempre.
   - **Ligero** para lo visual o de textos: el orquestador fija el alcance, el constructor construye, el tester escribe de 1 a 3 pruebas básicas y hay una sola revisión; las correcciones las aplica el constructor.
   - Si hay duda, completo.
2. **Documentación limitada a `SPEC.md` y ADRs.** Los reportes de revisión ya no se guardan en `reports/`: su resumen va en el PR. La revisión de arquitectura anota su fecha en `docs/backlog.md`.
3. **Pruebas que protegen algo real:** sin pruebas de estilos componente por componente, sin un caso por cada variante (se usa un representativo, los límites y, si hace falta, un invariante en un solo test) y sin repetir la misma regla en dos capas.
4. **El modelo más económico que sirva para cada agente:** `haiku` para el documentador; `sonnet` para planificador, diseñador UX, constructor, tester, revisor y refactorizador; `opus` para el arquitecto. El orquestador sube constructor y revisor a `opus` solo en rebanadas completas que tocan cálculos, datos o servicios externos.

## Alternativas consideradas
- **Mantener el flujo completo siempre:** máxima rigurosidad, pero el costo no se justifica en cambios visuales.
- **Dejar todo en `inherit`:** simple, pero usa el modelo más caro en tareas mecánicas.
- **Quitar las revisiones en el modo ligero:** más barato aún, pero sin ninguna mirada externa los errores visuales y de accesibilidad pasan.

## Consecuencias
- ✅ Menos créditos por rebanada, sobre todo en cambios visuales.
- ✅ Menos pruebas que mantener y que leer en cada revisión.
- ⚠️ Clasificar mal una rebanada como ligera puede dejar un cálculo con pocas pruebas: por eso la duda se resuelve en completo y el usuario confirma el modo.
- ⚠️ `haiku` puede quedarse corto en una SPEC compleja: si pasa, el orquestador lanza al documentador con `model: sonnet`.
- ⚠️ Los proyectos existentes reciben el cambio con `--solo-equipo`; las líneas de `CLAUDE.md` sobre modos y documentación se agregan a mano.
