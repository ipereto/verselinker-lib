# Agregar un stack nuevo

El núcleo (agentes, flujo y estándares generales) **no depende del stack**. Ya hay dos stacks que sirven de ejemplo: `expo-typescript` (app con interfaz) y `libreria-typescript` (librería sin interfaz, donde el `package.json` viene de la plantilla y `plantilla.json` no lleva `scripts`). Para agregar uno nuevo, por ejemplo `python-fastapi`, se crean dos piezas y se respeta un contrato.

## El contrato: `factory.json`
Los agentes y el hook nunca tienen comandos escritos a mano: los leen de `factory.json` en la raíz del proyecto. Cualquier stack debe definir:

```json
{
  "stack": "python-fastapi",
  "commands": {
    "dev": "uvicorn app.main:app --reload",
    "typecheck": "mypy .",
    "lint": "ruff check .",
    "lintFile": "ruff check --fix",
    "test": "pytest",
    "arch": "lint-imports",
    "dup": "...",
    "verify": "make verify"
  },
  "hooks": { "lintOnEdit": true, "lintExtensions": [".py"] },
  "paths": { "features": "src/features", "shared": "src/shared", "backlog": "docs/backlog.md", "adr": "docs/adr" }
}
```
Si un comando no aplica, omítelo. `verify` es obligatorio: es lo que se ejecuta antes de cada commit.

## Pieza 1: la skill del stack
Crea `plugins/factory/skills/stack-<stack>/SKILL.md` siguiendo el modelo de `stack-expo-typescript`:
- Estructura de carpetas (rebanadas verticales adaptadas al stack).
- Convenciones del lenguaje y del framework.
- Estado, datos, errores y tests en ese stack.
- El nombre debe ser exactamente `stack-` + el valor de `"stack"` en `factory.json`.

## Pieza 2: la plantilla
Crea `plugins/factory/plantillas/<stack>/` con:
- `INSTALAR.md`: pasos exactos (crear proyecto con la herramienta oficial, copiar archivos, instalar dependencias de calidad, scripts).
- `archivos/`: `CLAUDE.md`, `factory.json`, configuración de linters y de reglas de arquitectura, `docs/backlog.md`, `docs/adr/` y lo mínimo de `src/shared/`.

Herramientas equivalentes por stack (orientativo):

| Necesidad | TypeScript | Python | C# / .NET |
|---|---|---|---|
| Lint | ESLint | Ruff | Roslyn analyzers |
| Tipos | tsc | mypy / pyright | compilador |
| Arquitectura | dependency-cruiser | import-linter | NetArchTest / ArchUnitNET |
| Duplicación | jscpd | jscpd | jscpd |
| Tests | Jest / Vitest | pytest | xUnit |

## Probarlo
1. Crea un proyecto de prueba con `/iniciar-proyecto <stack> prueba`.
2. Haz una rebanada completa (`nueva-rebanada` y `cerrar-rebanada`).
3. Si algo del flujo no encaja, ajusta la skill o la plantilla, **no** los agentes.
4. Registra el nuevo stack en el `CHANGELOG.md` y sube la versión del plugin.
