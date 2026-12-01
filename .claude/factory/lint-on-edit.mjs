#!/usr/bin/env node
// Hook PostToolUse de my-software-factory.
// Después de cada edición, ejecuta el linter del proyecto sobre el archivo editado.
// El comando se lee de factory.json (raíz del proyecto), así el hook no depende del stack.
//
// Códigos de salida:
//   0 -> todo bien (o no aplica)
//   2 -> el linter encontró problemas; Claude recibe la salida y debe corregirlos

import { readFileSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";
import { join, extname, relative } from "node:path";

function readStdin() {
  try {
    return readFileSync(0, "utf8");
  } catch {
    return "";
  }
}

let input = {};
try {
  input = JSON.parse(readStdin() || "{}");
} catch {
  process.exit(0);
}

const projectDir = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
const configPath = join(projectDir, "factory.json");
if (!existsSync(configPath)) process.exit(0); // proyecto sin la fábrica: no hacer nada

let config;
try {
  config = JSON.parse(readFileSync(configPath, "utf8"));
} catch {
  console.error("factory.json no es un JSON válido; el lint automático se omitió.");
  process.exit(0);
}

const hooksCfg = config.hooks ?? {};
if (hooksCfg.lintOnEdit === false) process.exit(0);

const lintFile = config.commands?.lintFile;
if (!lintFile) process.exit(0);

// Si el linter aún no está instalado (proyecto recién creado), no bloquear.
if (hooksCfg.requiere && !existsSync(join(projectDir, hooksCfg.requiere))) process.exit(0);

const filePath = input.tool_input?.file_path ?? input.tool_input?.path;
if (!filePath) process.exit(0);

const extensions = hooksCfg.lintExtensions ?? [".ts", ".tsx", ".js", ".jsx"];
if (!extensions.includes(extname(filePath))) process.exit(0);

const rel = relative(projectDir, filePath);
if (rel.startsWith("..") || rel.includes("node_modules")) process.exit(0);

try {
  execSync(`${lintFile} "${filePath}"`, {
    cwd: projectDir,
    stdio: "pipe",
    encoding: "utf8",
    timeout: 55_000,
  });
  process.exit(0);
} catch (error) {
  const output = `${error.stdout ?? ""}${error.stderr ?? ""}`.trim();
  console.error(
    `El linter encontró problemas en ${rel}. Corrígelos antes de continuar:\n\n${output.slice(0, 4000)}`
  );
  process.exit(2);
}
