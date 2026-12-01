---
name: estandares-codigo
description: Estándares de código de my-software-factory (independientes del stack) - arquitectura por rebanadas, responsabilidades, abstracciones con criterio, dependencias, nombres, errores y tests. Cárgala antes de escribir, revisar o refactorizar código.
---
# Estándares de código

Estas reglas aplican a cualquier stack. Las convenciones específicas de cada tecnología están en su skill `stack-<nombre>`. Las reglas propias de cada proyecto están en su `CLAUDE.md` y sus ADRs, y **mandan sobre estas** si hay conflicto.

Principio general: **código simple que se pueda cambiar fácil.** Clean code, SOLID, DRY y KISS son medios, no fines. Cuando chocan, gana la opción más simple que mantenga el código fácil de cambiar.

## 1. Arquitectura por rebanadas verticales
- Cada funcionalidad vive en `src/features/<rebanada>/`, con todo lo suyo: interfaz, lógica, datos, tests y `SPEC.md`.
- Dentro de una rebanada, tres capas (solo las que hagan falta):
  - `domain/` — reglas de negocio **puras**: sin framework, sin interfaz, sin red ni almacenamiento.
  - `data/` — acceso a API, base de datos o almacenamiento. Traduce datos externos a tipos del dominio.
  - `ui/` — pantallas y componentes de la rebanada.
- `index.ts` es la **única puerta de entrada** de la rebanada. Otras rebanadas importan solo desde ahí.
- `src/shared/` contiene lo genuinamente común (sistema de diseño, utilidades, cliente HTTP). **`shared` nunca importa de `features`.**
- Las dependencias van hacia adentro: `ui → domain`, `data → domain`. **El dominio no depende de nadie.**
- Nada de dependencias circulares.

## 2. Responsabilidades (S de SOLID, con criterio)
- Una función hace una cosa. Si necesitas "y" para describirla, divídela.
- Funciones de hasta 50 líneas y máximo 3 parámetros; si necesitas más, usa un objeto con nombre. El lint lo verifica y `verify` falla si no se cumple (en las plantillas `expo-typescript` y `libreria-typescript`, `max-lines-per-function` y `max-params`).
- Un componente de interfaz no hace llamadas de red ni contiene reglas de negocio: las recibe o las delega en un hook.
- Un archivo, un concepto principal.

## 3. Abstracciones: cuándo sí y cuándo no
- **No crees** una interfaz, clase base o capa hasta que haya **dos implementaciones reales** o un test que la necesite.
- **Regla de tres:** repetir algo 2 veces es aceptable; a la 3.ª, extrae.
- Antes de extraer código "duplicado", confirma que sea la misma regla y no una coincidencia. Dos reglas de negocio que hoy se parecen pueden divergir mañana.
- Usa un patrón de diseño solo si resuelve un problema que **ya existe** en el código, y nómbralo en un comentario (`// Patrón Strategy: ...`).
- Prefiere funciones y composición a herencia.
- La sobreingeniería es un defecto, igual que la duplicación.

## 4. Acoplamiento y cohesión
- Lo que cambia junto, vive junto (en la misma rebanada).
- Depende de lo mínimo: pasa los datos que una función necesita, no el objeto entero "por si acaso".
- Las librerías externas se usan desde `data/` o desde envoltorios en `shared/`, no regadas por todo el código. Así cambiarlas cuesta poco.

## 5. Nombres
- Que expliquen intención: `clientesActivos`, no `lista2`; `calcularTotalConImpuestos`, no `procesar`.
- Booleanos como pregunta: `estaCargando`, `tienePermiso`.
- Sin abreviaturas crípticas. Sin números mágicos: usa constantes con nombre.
- El idioma de los nombres de código lo define el `CLAUDE.md` del proyecto; por defecto, inglés para código y español para textos visibles al usuario y documentación.

## 6. Errores y estados
- Nunca ignores un error en silencio: manéjalo, muéstralo o propágalo con contexto.
- Toda operación asíncrona tiene sus cuatro estados en la interfaz: **vacío, cargando, error y éxito**.
- Los mensajes de error al usuario dicen **qué pasó y qué puede hacer**.
- Valida los datos externos en el borde (`data/`); el dominio trabaja con datos válidos.

## 7. Comentarios
- El código claro no necesita comentarios que repitan lo que hace.
- Comenta el **porqué** cuando no es obvio: una decisión, una limitación, un caso raro.
- Nada de código comentado ni `TODO` sin contexto: si queda pendiente, va al backlog.

## 8. Tests
- Prueba comportamiento, no implementación.
- Prioridad: dominio (rápido y valioso) → datos → interfaz (flujo principal y estados).
- Un test que falla debe explicar qué se rompió con solo leer su nombre.
- Cada test protege algo real. Sin tests de estilos, sin repetir el mismo caso por cada variante y sin probar la misma regla en dos capas.

## 9. Code smells que siempre se señalan
Función o componente largo · demasiados parámetros · condicionales anidados (más de 3 niveles) · `switch` o `if` largos sobre tipos (considera un mapa) · datos que siempre viajan juntos sin un tipo propio · una clase que usa más datos de otra que propios · cambios que obligan a tocar muchos archivos dispersos · nombres engañosos · abstracciones sin uso · estados de interfaz faltantes.
