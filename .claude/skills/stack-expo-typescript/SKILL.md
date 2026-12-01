---
name: stack-expo-typescript
description: Convenciones del stack Expo + React Native + TypeScript (web, Android e iOS desde un solo código) para my-software-factory - estructura, rutas, estado, estilos, plataformas, accesibilidad y tests. Cárgala junto con estandares-codigo en proyectos con "stack" igual a "expo-typescript".
---
# Stack: Expo + TypeScript

Complementa `estandares-codigo`. Si un ADR del proyecto dice otra cosa, manda el ADR.

## Estructura
```
app/                         # rutas de Expo Router: archivos DELGADOS
  _layout.tsx
  (tabs)/...
  clientes/[id].tsx          # solo importa la pantalla desde src/features/<x>
src/
  features/<rebanada>/
    domain/                  # TS puro: tipos, reglas, validaciones
    data/                    # API, Supabase, AsyncStorage, etc.
    ui/                      # pantallas, componentes y hooks de la rebanada
    __tests__/
    index.ts                 # API pública: exporta pantallas y tipos necesarios
    SPEC.md
  shared/
    theme/                   # tokens: colores, espaciado, tipografía, radios
    ui/                      # componentes base del sistema de diseño
    lib/                     # utilidades genéricas
```
- Un archivo de ruta en `app/` solo hace: `export { default } from '@/src/features/<x>';` o renderiza la pantalla con los parámetros de la ruta. **Sin lógica.**
- Importa con el alias `@/` (configurado en `tsconfig.json`), nunca con `../../..` entre carpetas de primer nivel.

## TypeScript
- `strict: true`. Prohibido `any`; usa `unknown` y valida.
- Tipos del dominio en `domain/`. Los tipos de la API externa se traducen en `data/`.
- Para validar datos externos, una librería de esquemas (por ejemplo Zod) en `data/`, si el proyecto la adoptó (ADR).

## Estado y datos
- **Datos del servidor:** TanStack Query (cuando el proyecto lo adopte), en hooks de la rebanada (`ui/useClientes.ts`) que llaman a funciones de `data/`.
- **Estado de pantalla:** `useState` / `useReducer` locales.
- **Estado global:** solo si de verdad varias rebanadas lo comparten (sesión, preferencias). Zustand si se adopta (ADR).
- Nada de llamadas `fetch` dentro de componentes.

## Estilos y sistema de diseño
- Usa siempre los tokens de `src/shared/theme` (colores, espaciados, tipografía). **Nada de colores ni tamaños sueltos** en los componentes.
- Reutiliza los componentes de `src/shared/ui` (`Screen`, `Button`, `TextField`, `Card`, `StateView`). Si falta uno que necesitan 2+ rebanadas, agrégalo ahí.
- `StyleSheet.create` al final del archivo del componente.

## Plataformas (web, Android, iOS)
- Por defecto, un solo componente para las tres.
- Diferencias pequeñas: `Platform.select({ web: ..., default: ... })`.
- Diferencias grandes: archivos `.web.tsx`, `.ios.tsx`, `.android.tsx`, con **la misma API**.
- Usa `Screen` (con área segura) en todas las pantallas.
- En web: ancho máximo de contenido (ya lo aplica `Screen`), foco visible con teclado y hover donde ayude.
- No uses APIs exclusivas del navegador (`window`, `document`) fuera de archivos `.web.tsx`.

## Accesibilidad
- Todo elemento tocable: `accessibilityRole` y `accessibilityLabel` (o texto visible).
- Área táctil mínima de 44×44 (usa `hitSlop` si el elemento es pequeño).
- No transmitas información solo con color.
- Respeta el tamaño de fuente del sistema (no bloquees `allowFontScaling`).

## Tests
- Jest con el preset `jest-expo` y `@testing-library/react-native`.
- Tests junto a la rebanada en `__tests__/`.
- Dominio: tests puros, sin renderizar.
- Interfaz: `render`, `screen.getByRole` / `getByText`, `fireEvent` o `userEvent`; verifica lo que ve el usuario y los cuatro estados. Desde `@testing-library/react-native` 14, `render`, `fireEvent` y `userEvent` son asíncronos: siempre `await render(...)` y `await fireEvent.press(...)` dentro de un `it(..., async () => ...)`.
- Simula la capa `data/` con `jest.mock`; nunca llames servicios reales en tests. Las variables que use la fábrica de `jest.mock` deben empezar por `mock` (por ejemplo `mockReplace`).

## Comandos (definidos en factory.json)
- `npx expo start` — desarrollo (Expo Go en el teléfono, o `w` para web)
- `npm run verify` — typecheck + lint + arquitectura + duplicación + tests
