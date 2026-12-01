---
name: vista-previa
description: Publica una vista previa de la app para probarla fuera del entorno de desarrollo - versión web con enlace (EAS Hosting) y APK de Android (EAS Build). Úsala en sesiones en la nube, donde no se puede abrir la app en el teléfono con un servidor local.
argument-hint: "[web | android | ambas]"
disable-model-invocation: true
---
# Vista previa

Plataforma pedida: **$ARGUMENTS** (si está vacío, usa `web`: es la más rápida).

## 1. Requisitos (verifícalos sin mostrar secretos)
- `factory.json` debe definir `commands.previewWeb` y/o `commands.previewAndroid`. Si no existen, el stack no soporta vista previa: dilo y detente.
- La variable de entorno `EXPO_TOKEN` debe existir. Compruébalo con `test -n "$EXPO_TOKEN" && echo ok || echo falta` (**nunca imprimas su valor**).
  - Si falta: explica al usuario que debe crear un token en expo.dev (Account settings → Access tokens) y guardarlo como variable `EXPO_TOKEN` en la **configuración del entorno** de Claude Code en la nube. **Nunca le pidas que lo pegue en el chat.** Detente.
- El proyecto debe estar vinculado a EAS: si `app.json` no tiene `expo.extra.eas.projectId`, ejecuta `npx eas-cli@latest init --non-interactive --force` y haz commit del cambio en `app.json` (`chore: vincular proyecto con EAS`).

## 2. Publicar
- **web:** ejecuta `commands.previewWeb`. Al final la salida trae un enlace de vista previa (dominio `expo.app`). Entrégaselo al usuario: lo puede abrir en el navegador del celular o del computador.
- **android:** ejecuta `commands.previewAndroid`. Devuelve el enlace a la página del build en expo.dev; cuando termine (unos minutos), ahí aparece el APK para instalar en el teléfono Android.
- **ios:** explica que instalar en un iPhone requiere una cuenta de Apple Developer (pago anual). Mientras tanto, la versión web se puede probar en Safari del iPhone.

## 3. Si algo falla
Muestra el error resumido y la causa probable (token, red bloqueada, proyecto sin vincular, error de compilación). Si es un error de compilación del código, ofrécele pasarlo al **constructor**.
