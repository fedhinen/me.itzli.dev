---
title: "vela"
description: "Servidor MCP que convierte la descripción de un sistema en un diagrama draw.io editable: arquitecturas cloud con íconos nativos, secuencias UML y flujos."
tags: ["TypeScript", "MCP", "draw.io", "AWS", "Diagramas"]
date: 2026-12-22
order: 0
featured: true
lang: "es"
repo: "https://github.com/fedhinen/vela"
logo: "/assets/projects/vela-symbol.svg"
logoDark: "/assets/projects/vela-symbol-dark.svg"
---

**vela** es un servidor [MCP](https://modelcontextprotocol.io/) que convierte un sistema descrito en un archivo **draw.io editable**, con una página por vista. No genera HTML, no hay íconos que descargar ni paso de build. También se instala como plugin de Claude Code, con una skill que elige la vista y la herramienta adecuadas.

## Qué hace

- **Arquitecturas**: AWS, Google Cloud, Azure y Kubernetes con sus íconos nativos, mezclables en un mismo diagrama multicloud y acomodadas automáticamente con ELK.
- **Flujos**: secuencias UML, workflows, flujos de datos (DFD) y máquinas de estado, cada uno en una sola llamada.
- **Nueve diagramas tipados**: árbol, capas, Gantt, timeline, Kanban, journey, swimlane, ER y clases, validados contra un JSON Schema.
- **Validación**: `validate_diagram` detecta conexiones colgantes, ids duplicados, servicios sin ícono y ciclos de grupos, y puede repararlos.
- **Exportación** a PNG, SVG o PDF con la CLI de draw.io.

## Code mode

Con `VELA_CODE_MODE=1` el servidor expone una sola herramienta `code` que ejecuta un script de JavaScript sobre todas las demás, aislado en workerd: sin red ni sistema de archivos. Los scripts que funcionan se guardan como snippets reutilizables.
