# Trabajar en la nube (Claude Code en claude.ai/code)

Para construir sin usar un computador propio: las sesiones corren en servidores de Anthropic, conectadas a tu GitHub, y las abres desde cualquier navegador (celular, tablet o un computador personal).

En la nube **no se instala el plugin**: cada proyecto lleva el equipo dentro de su carpeta `.claude/`. Por eso, en proyectos creados así, los comandos van **sin prefijo**: `/nueva-rebanada`, `/cerrar-rebanada`, `/vista-previa`, etc.

## Preparación (una sola vez)

1. **Acceso a red del entorno.** En la configuración del entorno de Claude Code en la nube, habilita el acceso a internet (al menos a npm y a expo.dev). Sin eso no se pueden instalar paquetes.
2. **Cuenta de Expo** (gratuita) en expo.dev, para las vistas previas.
3. **Token de Expo:** en expo.dev → Account settings → Access tokens, crea uno y guárdalo como variable de entorno `EXPO_TOKEN` en la **configuración del entorno** de Claude Code. **Nunca lo pegues en el chat.**

4. **Plugins de diseño (opcional, recomendado):** activa `frontend-design` y `design` en tu cuenta de Claude. Se cargan solos en cada sesión y el equipo los usa para la identidad visual, la accesibilidad y los textos. Los errores de conexión de sus conectores (Figma, Slack, Notion…) al abrir la sesión son normales. Ver [DISENO.md](DISENO.md).

## Crear un proyecto nuevo

1. En GitHub crea un repositorio **privado y vacío** para la app (por ejemplo `mi-app`), sin README.
2. Abre **claude.ai/code**, elige ese repositorio y el entorno configurado, e inicia una sesión.
3. Escribe este primer mensaje (cambia el nombre):

> Agrega el repositorio ipereto/my-software-factory a esta sesión y sigue `plugins/factory/plantillas/expo-typescript/INSTALAR.md` (para una librería, `plantillas/libreria-typescript/INSTALAR.md`) para iniciar este proyecto con el nombre **mi-app**. Usa el script `instalar-en-proyecto.mjs`, instala las dependencias, ejecuta `npm run verify` y haz el commit inicial y el push. El autor del commit soy yo, con mi correo noreply de GitHub, y Claude va como coautor.

4. Cuando termine, abre `CLAUDE.md` (o pídele a Claude que lo edite) y escribe en 2-3 líneas qué es la app.

## El día a día

Abre una sesión nueva sobre el repositorio de la app y usa el flujo de siempre:
```
/nueva-rebanada registrar clientes con nombre, teléfono y correo
/vista-previa web          # para ver lo construido en tu navegador o celular
/cerrar-rebanada
```
Cada rebanada se trabaja en su propia rama `rebanada/<nombre>` y se cierra con un PR hacia `main` (ver ADR-0005). Si la sesión está configurada para subir solo a una rama determinada (por ejemplo `main` o una rama `claude/...`), Claude te pedirá autorización para subir a `rebanada/<nombre>`: acéptala, o dile qué rama usar. Después de cerrar, haz el merge del PR en GitHub.

Consejo: **una sesión por rebanada.** Al cerrar la rebanada todo queda en el repositorio (código, SPEC, ADRs, backlog), así que la siguiente sesión empieza limpia.

## Probar la app desde la nube

| Plataforma | Cómo | Tiempo |
|---|---|---|
| **Web** | `/vista-previa web` → enlace `expo.app` para abrir en cualquier navegador, también en el celular | 1–3 min |
| **Android** | `/vista-previa android` → APK desde expo.dev para instalar en el teléfono | 10–20 min |
| **iOS** | Requiere cuenta de Apple Developer (pago anual). Mientras tanto, prueba la versión web en Safari | — |

El ciclo es más lento que en un computador local con Expo Go. Por eso conviene validar casi todo en la versión web y usar Android para revisar detalles de móvil.

## Actualizar el equipo en un proyecto

Cuando mejores my-software-factory, en una sesión del proyecto:

> Agrega el repositorio ipereto/my-software-factory y ejecuta `node <ruta>/plugins/factory/scripts/instalar-en-proyecto.mjs . --solo-equipo`. Muéstrame qué cambió y haz commit: `chore: actualizar my-software-factory a <versión>`.

`--solo-equipo` reemplaza agentes, skills, documentación y hook en `.claude/`, sin tocar tu código, `CLAUDE.md` ni `factory.json`. La versión instalada queda en `.claude/factory/VERSION`.

## Si trabajas desde un proyecto de Claude (coordinador e hilos)
Pega en las instrucciones del proyecto el texto de [INSTRUCCIONES-PROYECTO.md](INSTRUCCIONES-PROYECTO.md). Sin él, los hilos pueden saltarse a los subagentes.

## Si después trabajas en un computador personal

Todo sigue funcionando: el proyecto ya trae el equipo en `.claude/`. No hace falta instalar el plugin; si lo instalas igual, tendrás los comandos duplicados (`/nueva-rebanada` y `/nueva-rebanada`) y el lint se ejecutará dos veces. Desinstala uno de los dos.
