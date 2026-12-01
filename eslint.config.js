// Configuración de ESLint (flat config) con typescript-eslint.
// Mismas reglas de calidad que la plantilla expo-typescript.
// Advertencias (warn): el hook de edición las muestra sin bloquear, pero `npm run lint`
// usa --max-warnings 0, así que bloquean `verify` y el CI (ADR-0008).
// Errores (error): bloquean también el hook de edición.
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig([
  { ignores: ['dist/*', 'node_modules/*', 'coverage/*', '.claude/*', '.dependency-cruiser.cjs'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ['**/*.{ts,js,mjs}'],
    rules: {
      // Responsabilidades y complejidad (estandares-codigo §2 y §9)
      complexity: ['warn', 10],
      'max-depth': ['warn', 3],
      'max-params': ['warn', 3],
      'max-lines-per-function': ['warn', { max: 50, skipBlankLines: true, skipComments: true }],
      'max-lines': ['warn', { max: 300, skipBlankLines: true, skipComments: true }],
      // Errores y claridad
      eqeqeq: ['error', 'always'],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-nested-ternary': 'warn',
    },
  },
  {
    // Scripts de Node (no es código de la librería): pueden usar process.
    files: ['scripts/**/*.mjs'],
    languageOptions: { globals: { process: 'readonly', console: 'readonly' } },
  },
  {
    // En los tests, `describe(() => { ... })` agrupa casos: medir su largo como si fuera
    // una función solo empuja a partir archivos sin ganar claridad.
    files: ['**/__tests__/**', '**/*.test.ts'],
    rules: {
      'max-lines-per-function': 'off',
    },
  },
]);
