#!/usr/bin/env node
// Comprueba que dist/ esté al día con src/: lee dist/, ejecuta el build, lo lee de nuevo y falla
// si algún archivo cambió, apareció o desapareció. No depende de git.
// dist/ se versiona: tras tocar src/, ejecuta "npm run build" y haz commit de dist/ junto con el código.
import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

function leerDist(carpeta = 'dist') {
  const archivos = new Map();
  for (const entrada of readdirSync(carpeta, { withFileTypes: true })) {
    const ruta = join(carpeta, entrada.name);
    if (entrada.isDirectory()) {
      for (const [r, contenido] of leerDist(ruta)) archivos.set(r, contenido);
    } else {
      archivos.set(ruta, readFileSync(ruta, 'utf8'));
    }
  }
  return archivos;
}

if (!existsSync('dist')) {
  console.error('No existe dist/. Ejecuta "npm run build" y haz commit de dist/ junto con el código.');
  process.exit(1);
}

const antes = leerDist();
execSync('npm run build', { stdio: 'inherit' });
const despues = leerDist();

const diferencias = [];
for (const [ruta, contenido] of antes) {
  if (!despues.has(ruta)) diferencias.push(`${ruta} (desapareció)`);
  else if (despues.get(ruta) !== contenido) diferencias.push(`${ruta} (cambió)`);
}
for (const ruta of despues.keys()) {
  if (!antes.has(ruta)) diferencias.push(`${ruta} (apareció)`);
}

if (diferencias.length > 0) {
  console.error(
    `dist/ no estaba al día con src/. Ya se reconstruyó: haz commit de dist/ junto con el código.\n${diferencias.join('\n')}`,
  );
  process.exit(1);
}
