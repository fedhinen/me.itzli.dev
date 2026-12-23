---
title: "vela"
description: "MCP server that turns a described system into an editable draw.io diagram: cloud architectures with native icons, UML sequences and flows."
tags: ["TypeScript", "MCP", "draw.io", "AWS", "Diagrams"]
date: 2026-12-22
order: 0
featured: true
lang: "en"
repo: "https://github.com/fedhinen/vela"
logo: "/assets/projects/vela-symbol.svg"
logoDark: "/assets/projects/vela-symbol-dark.svg"
---

**vela** is an [MCP](https://modelcontextprotocol.io/) server that turns a described system into an **editable draw.io file**, one page per view. No HTML, no icons to download, no build step. It also installs as a Claude Code plugin, with a skill that picks the right view and tool for a request.

## What it does

- **Architectures**: AWS, Google Cloud, Azure and Kubernetes with their native icons, mixable in one multicloud diagram and laid out automatically with ELK.
- **Flows**: UML sequences, workflows, data flows (DFD) and state machines, each in a single call.
- **Nine typed diagrams**: tree, layers, Gantt, timeline, Kanban, journey, swimlane, ER and class, validated against a JSON Schema.
- **Validation**: `validate_diagram` catches dangling connections, duplicate ids, services with no icon and group cycles, and can repair them.
- **Export** to PNG, SVG or PDF through the draw.io CLI.

## Code mode

With `VELA_CODE_MODE=1` the server exposes a single `code` tool that runs a JavaScript script over every other tool, sandboxed in workerd: no network, no filesystem. Scripts that work are saved as reusable snippets.
