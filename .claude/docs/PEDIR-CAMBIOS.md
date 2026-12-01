# Cómo pedir cambios

Siempre hablas con el **orquestador** en lenguaje natural. No necesitas saber qué agente hace qué: él decide a quién pasar tu pedido.

## 1. Algo de la rebanada actual no te gusta
En la validación, o en cualquier momento:
> "El formulario debe validar el correo antes de guardar, y el botón va abajo, no arriba."

El orquestador se lo devuelve al **constructor** (o consulta al **diseñador UX** si es de experiencia). Si es visual, **adjunta una captura**.

## 2. No te gusta el enfoque completo
> "Esto no es lo que quería. Descártalo y empecemos la rebanada de nuevo."

El orquestador te muestra los archivos que se descartan y vuelve al último commit. También puedes deshacer los últimos pasos de la sesión con los puntos de control de Claude Code (`/rewind`, o `Esc` dos veces).

## 3. No estás de acuerdo con un hallazgo del revisor
En la pausa de `/cerrar-rebanada`:
> "Aplica 1 y 3. El 2 no: prefiero mantener la validación en el componente porque solo la usa esta pantalla."

Si tu razón es de fondo, el **documentador** la registra como ADR y el revisor deja de señalarla.

También puedes responder en GitHub al comentario del hallazgo en el PR ("no, porque…"): el orquestador lee tus respuestas antes de corregir.

## 3b. Pedir cambios desde el PR
Durante `/cerrar-rebanada`, cualquier comentario tuyo en el PR (general o en una línea) cuenta como pedido:
> "Este texto debería decir 'mesa' en minúscula."

El orquestador lo suma a la lista de la pausa (como `U1`, `U2`…), lo aplica si lo apruebas y responde en el hilo con el commit del cambio. Si dejas comentarios nuevos después, avísale y vuelve a leerlos.

## 4. Algo que no debe volver a pasar
> `/aprender no usar librerías de fechas externas; usar Intl y Date nativos`

La regla se guarda donde corresponde (CLAUDE.md, lint o ADR) y te muestran el cambio antes de aplicarlo.

## 5. Cambiar una rebanada ya cerrada
Es una rebanada nueva y pequeña:
> `/nueva-rebanada la búsqueda de clientes también debe buscar por teléfono`

Los tests de la rebanada original protegen lo que ya funcionaba.

## 6. Hablar directo con un agente
> "Pídele al arquitecto su opinión sobre cómo manejar la sesión del usuario."

## Consejos
- **Concreto mejor que general:** "el título es muy pequeño" en vez de "no me gusta cómo se ve".
- **Di el porqué** cuando puedas: el agente generaliza mejor.
- **Una cosa a la vez** si el cambio es grande.
- **Capturas de pantalla** para todo lo visual.
