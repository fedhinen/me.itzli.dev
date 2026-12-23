---
title: "grant"
description: "App nativa de macOS en Rust para organizar accesos AWS por cliente y usarlos desde las herramientas oficiales."
tags: ["Rust", "GPUI", "macOS", "AWS IAM Identity Center"]
date: 2026-12-18
order: 4
featured: true
lang: "es"
repo: "https://github.com/fedhinen/grant"
logo: "/assets/projects/grant-symbol.svg"
logoDark: "/assets/projects/grant-symbol-reversed.svg"
---

**grant** organiza los accesos cloud por cliente, empresa o proyecto y los hace reutilizables desde las herramientas oficiales: escribe perfiles estándar en `~/.aws/config` y abre las consolas de AWS en Firefox. Está hecho para quien cambia de cuenta y de rol varias veces al día.

## Cómo funciona

- **Organizaciones** agrupan perfiles; **Conexiones** (IAM Identity Center: Start URL, región, `sso-session`) son globales y cualquier perfil las puede usar.
- **Tipos de perfil**: Identity Center (SSO), IAM web (solo consola), AssumeRole y perfiles de AWS CLI existentes, que se adoptan tal cual.
- **Adopción del config**: al iniciar, cada `sso-session` se vuelve una conexión reutilizable y cada perfil llega a «Sin organizar». Lo que Grant escribe es visible y predecible: la terminal sigue funcionando con los mismos nombres de perfil.
- **Formularios que preguntan lo esencial primero**: conexión → cuenta → rol, con nombre, región y nombre CLI generados al final.
- **Probar perfil** ejecuta `aws sts get-caller-identity` y muestra cuenta y ARN.

## Local por diseño

Sin servidor, sin cuenta de Grant, sin sincronización ni telemetría. La AWS CLI gestiona las sesiones y las contraseñas y el MFA se quedan en el navegador. La interfaz es nativa (Rust + GPUI), pensada para usarse con teclado.
