# Guía de uso

> ¿Trabajas en la nube (claude.ai/code)? Lee primero [NUBE.md](NUBE.md): allí los comandos van sin el prefijo `` y la instalación es distinta. El flujo del día a día es el mismo.

## 1. Instalar (una vez por computador)
1. Instala Claude Code, git y Node.js LTS.
2. Asegúrate de que git tenga acceso a tu repositorio privado (`gh auth login` o llave SSH).
3. En Claude Code:
   ```
   /plugin marketplace add <tu-usuario>/my-software-factory
   /plugin install factory@my-software-factory
   ```
4. Comprueba que quedó: escribe `/` y deberías ver los comandos. También `/agents` debe listar los 9 subagentes.
5. (Opcional, recomendado) Instala los plugins de diseño de Anthropic: ver [DISENO.md](DISENO.md).

## 2. Crear un proyecto
Abre Claude Code en la carpeta donde quieres el proyecto y ejecuta:
```
/iniciar-proyecto expo-typescript mi-app
```
Esto crea la app con Expo (con `libreria-typescript` en lugar de `expo-typescript` crea una librería TypeScript), copia la plantilla (CLAUDE.md, factory.json, sistema de diseño, reglas de calidad) y deja el primer commit.

Después, **abre `CLAUDE.md` y escribe en 2-3 líneas qué es la app.** Es el contexto que todos los agentes leen.

Para un proyecto que ya existe, el mismo comando te muestra qué agregaría antes de hacerlo.

## 3. El día a día: una rebanada a la vez

### Construir
```
/nueva-rebanada registrar clientes con nombre, teléfono y correo
```
1. Se elige el **modo**: completo (cálculos, datos, servicios externos) o ligero (cambios visuales o de textos). Ver [FLUJO.md](FLUJO.md).
2. El **planificador** propone el alcance y de 3 a 5 **criterios de aceptación** ("Cuando…, el sistema debe…") → ⏸ tú apruebas o ajustas.
3. Si hay reglas de negocio, el **tester** escribe primero sus tests, desde los criterios.
4. El **diseñador UX** define el flujo, los estados de pantalla y los textos (si hay pantalla nueva). En la primera rebanada con pantallas propone además la **identidad visual** de la app (colores, tipografía, espaciado) → ⏸ tú la apruebas.
5. El **constructor** lo implementa, hace pasar los tests del dominio y te dice cómo probarlo.
6. ⏸ Pruebas la app (`npx expo start`: QR para el teléfono o `w` para web). Pides cambios hasta que quede como quieres.

### Cerrar
```
/cerrar-rebanada
```
1. El **tester** comprueba cada criterio con tests; si el código no cumple uno, lo reporta como bug.
2. El **documentador** escribe la `SPEC.md` (con los criterios y su test) y los ADRs necesarios.
3. Se verifica todo (`npm run verify`), se hace el commit en la rama `rebanada/<nombre>` y se abre un **PR en borrador** hacia `main`.
4. El **revisor** (código), el **diseñador UX** (experiencia) y, si la rebanada toca datos o permisos, el **revisor de seguridad** revisan en paralelo. Cada hallazgo aparece como comentario en su línea del PR.
5. ⏸ Eliges qué hallazgos aplicar ("1, 3 y 4"). También puedes comentar en el PR desde GitHub: el orquestador lee tus comentarios y los suma a la lista.
6. El **refactorizador** aplica lo aprobado con los tests en verde, y cada comentario del PR recibe respuesta ("Aplicado en…" o "No se aplica: …").
7. Se espera el **CI** (`verify` en GitHub Actions) en verde, el PR pasa a listo para revisar y tú haces el merge.

### Cada 3 a 5 rebanadas
```
/revision-arquitectura
```
El **arquitecto** revisa el sistema completo y propone mejoras como nuevas rebanadas, ADRs o reglas.

## 4. Pedir cambios y enseñar reglas
- Cualquier cambio: díselo al orquestador en lenguaje natural. Ver [PEDIR-CAMBIOS.md](PEDIR-CAMBIOS.md).
- Algo que nunca debe repetirse: `/aprender <la regla>`.

## 5. ¿Dudas?
```
/ayuda ¿cómo descarto una rebanada?
```

## Dónde queda cada cosa en un proyecto
| Qué | Dónde |
|---|---|
| Contexto y reglas del proyecto | `CLAUDE.md` |
| Comandos del stack (para agentes y hooks) | `factory.json` |
| Funcionalidades | `src/features/<rebanada>/` |
| Spec de cada rebanada | `src/features/<rebanada>/SPEC.md` |
| Sistema de diseño | `src/shared/theme/`, `src/shared/ui/` |
| Plan | `docs/backlog.md` |
| Decisiones | `docs/adr/` |
