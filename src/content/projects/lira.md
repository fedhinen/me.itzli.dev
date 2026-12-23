---
title: "lira"
description: "Notas de reuniones para macOS en Rust: graba sin bot, transcribe en local y resume con citas a la transcripción."
tags: ["Rust", "GPUI", "macOS", "ASR", "LLM"]
date: 2026-12-22
order: 1
featured: true
lang: "es"
repo: "https://github.com/fedhinen/lira"
logo: "/assets/projects/lira-symbol.svg"
logoDark: "/assets/projects/lira-symbol-dark.svg"
---

**lira** graba el audio del sistema y el micrófono durante una videollamada, sin unirse a la reunión. Al detener la grabación transcribe en la Mac, separa quién habla y genera título, resumen, decisiones y elementos de acción. Cada punto del resumen cita el fragmento de la transcripción que lo respalda.

## Qué hace

- **Graba sin bot**: audio del sistema y micrófono en dos pistas, directo a disco, con pausa.
- **Notas durante la llamada**: editor por bloques (títulos, listas, tareas, menú `/`) en la ventana principal o en un panel flotante que no roba el foco.
- **Transcripción local**: VAD, diarización y ASR con Parakeet TDT v3 (o Whisper), en español e inglés.
- **Resumen con citas**: las notas que escribiste pesan más, y se puede regenerar con otro proveedor (OpenAI, Anthropic o Bedrock) sin volver a transcribir.
- **Historial**: búsqueda de texto completo sin importar tildes, renombrar hablantes y exportar a Markdown.

## Privado por diseño

El audio **nunca sale de la Mac**: solo la transcripción y las notas van al proveedor de LLM configurado. Las claves de API viven en el Llavero de macOS y Bedrock usa tus credenciales de AWS. La interfaz es nativa (Rust + GPUI) y está pensada para una M1 con 8 GB.
