import { defineConfig } from 'tsdown';

// Empaqueta src/index.ts en un solo dist/index.js (ESM) con dist/index.d.ts.
// Un solo archivo = sin imports relativos, así corre en Node y en el navegador sin empaquetador.
export default defineConfig({
  entry: ['src/index.ts'],
  format: 'esm',
  target: 'es2022', // igual a tsconfig.json
  platform: 'neutral',
  dts: true,
  clean: true,
  sourcemap: false,
  minify: false,
});
