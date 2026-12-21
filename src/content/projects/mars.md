---
title: "mars"
description: "TUI en Go para abrir sesiones de AWS Systems Manager sin recordar la sintaxis de aws ssm start-session."
tags: ["Go", "AWS SSM", "TUI", "CLI"]
date: 2026-12-20
order: 1
featured: true
lang: "es"
repo: "https://github.com/fedhinen/mars"
logo: "/assets/projects/mars-symbol.svg"
logoDark: "/assets/projects/mars-symbol-dark.svg"
---

**mars** es una interfaz de terminal para abrir sesiones de AWS Systems Manager: eliges perfil, región e instancia, y arrancas una terminal, un port forwarding o un túnel hacia un host remoto. Sin copiar IDs de instancia ni armar a mano el comando de `aws ssm start-session`.

## Qué hace

- **Navegación por niveles**: perfil → región → instancias en línea en SSM → acción. Filtro difuso con `/` y atajos de teclado en cada vista.
- **Tres tipos de sesión**: terminal interactiva, port forwarding a la instancia y port forwarding *a través* de la instancia hacia otro host.
- **Descubrimiento de hosts remotos** en la VPC de la instancia: RDS/Aurora, DocumentDB, ElastiCache y Amazon MQ, junto con destinos configurados a mano o un host arbitrario.
- **Bookmarks**: cualquier sesión activa se guarda con un nombre y aparece en la vista de inicio. Un bookmark puede levantar varios túneles en paralelo.
- **SSO sin fricción**: si la sesión de IAM Identity Center caducó, ejecuta `aws sso login` una vez y reintenta.
- `--dry-run` muestra el comando exacto de AWS CLI sin iniciar nada.

## Decisiones técnicas

Perfiles, regiones, instancias y descubrimiento usan el **AWS SDK for Go v2** directamente; la AWS CLI solo se usa para iniciar la sesión y para el login SSO. Las peticiones corren en segundo plano para que la interfaz no se bloquee, y los resultados se cachean con un TTL configurable.

La interfaz sigue el fondo claro u oscuro de la terminal, degrada de TrueColor a ANSI y nunca usa el color como única señal. Si la salida se redirige, cambia a prompts numerados para no filtrar secuencias ANSI en un pipeline.

Los binarios se publican automáticamente en GitHub Releases desde cada merge a `main`.
