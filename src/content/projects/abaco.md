---
title: "abaco"
description: "Servidor MCP que crea estimaciones de costos en las calculadoras oficiales de AWS, Azure y Google Cloud y devuelve el enlace para compartirlas."
tags: ["JavaScript", "MCP", "AWS", "Azure", "Google Cloud"]
date: 2026-12-29
order: 0
featured: true
lang: "es"
repo: "https://github.com/fedhinen/abaco"
logo: "/assets/projects/abaco-symbol.svg"
logoDark: "/assets/projects/abaco-symbol-dark.svg"
---

**abaco** es un servidor [MCP](https://modelcontextprotocol.io/) con el que un agente convierte la descripción de una arquitectura en una **estimación de costos** dentro de la calculadora oficial de AWS, Azure o Google Cloud. El resultado es un enlace a la calculadora del proveedor, no un número inventado por el modelo. No pide cuenta ni credenciales de ninguna nube.

## Qué hace

- **Buscar** servicios y los campos que necesita cada uno.
- **Crear** una estimación y obtener su enlace. Cada servicio se revisa antes de guardar, y el agente recibe qué corregir si algo está mal.
- **Importar** una estimación existente a partir de su enlace.
- **Leer el costo** calculado: directo en Google Cloud, con Chromium en AWS y Azure.

## Code mode

Cotizar una arquitectura requiere muchas llamadas. Con `MCP_CODE_MODE=1` el servidor expone una herramienta `code` que ejecuta un script sobre todas las demás y devuelve solo el resultado, aislado en workerd: sin red ni sistema de archivos.

## Límites

- Las API de las calculadoras no están documentadas y pueden cambiar sin aviso.
- Los enlaces son públicos: cualquiera que tenga uno puede leer la estimación.
- Azure y Google Cloud usan precios de lista en USD, sin precios negociados.

abaco nació como un fork de [sample-aws-pricing-calculator-mcp](https://github.com/aws-samples/sample-aws-pricing-calculator-mcp) y no está afiliado a AWS, Microsoft ni Google.
