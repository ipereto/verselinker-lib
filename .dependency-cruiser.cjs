/**
 * Reglas de arquitectura de my-software-factory (librería con rebanadas verticales).
 * Se verifican con: npm run check:arch
 * Si una regla necesita una excepción, regístrala en un ADR antes de cambiarla.
 */
const TESTS = '(/__tests__/|\\.test\\.ts$)';

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'sin-dependencias-circulares',
      comment: 'Las dependencias circulares hacen el código difícil de entender y cambiar.',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'sin-paquetes-npm-en-src',
      comment:
        'La librería no tiene dependencias de ejecución: el código de src/ (sin tests) no importa paquetes npm.',
      severity: 'error',
      from: { path: '^src/', pathNot: TESTS },
      to: { dependencyTypes: ['npm', 'npm-dev', 'npm-optional', 'npm-peer', 'npm-no-pkg', 'npm-unknown'] },
    },
    {
      name: 'sin-modulos-de-node-en-src',
      comment: 'La librería debe correr también en el navegador: nada de node:fs, node:path, etc.',
      severity: 'error',
      from: { path: '^src/', pathNot: TESTS },
      to: { dependencyTypes: ['core'] },
    },
    {
      name: 'shared-no-conoce-features',
      comment: 'src/shared es común: nunca importa de src/features.',
      severity: 'error',
      from: { path: '^src/shared/' },
      to: { path: '^src/features/' },
    },
    {
      name: 'rebanadas-solo-por-index',
      comment: 'Una rebanada solo puede usar otra a través de su index.ts.',
      severity: 'error',
      from: { path: '^src/features/([^/]+)/' },
      to: {
        path: '^src/features/[^/]+/.+',
        pathNot: ['^src/features/$1/', '^src/features/[^/]+/index\\.ts$'],
      },
    },
    {
      name: 'api-publica-solo-por-index',
      comment: 'src/index.ts, shared y las pruebas de la API usan cada rebanada solo por su index.ts.',
      severity: 'error',
      from: { path: '^src/(index\\.ts$|shared/|__tests__/)' },
      to: { path: '^src/features/[^/]+/.+', pathNot: '^src/features/[^/]+/index\\.ts$' },
    },
    {
      name: 'nada-importa-dist',
      comment: 'dist/ es salida generada: ningún archivo la importa.',
      severity: 'error',
      from: {},
      to: { path: '^dist/' },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default', 'types'],
      extensions: ['.ts', '.js', '.mjs', '.json'],
    },
  },
};
