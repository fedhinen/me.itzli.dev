---
title: "lira"
description: "Meeting notes for macOS in Rust: records without a bot, transcribes locally and summarizes with citations to the transcript."
tags: ["Rust", "GPUI", "macOS", "ASR", "LLM"]
date: 2026-12-22
order: 0
featured: true
lang: "en"
repo: "https://github.com/fedhinen/lira"
logo: "/assets/projects/lira-symbol.svg"
logoDark: "/assets/projects/lira-symbol-dark.svg"
---

**lira** records system audio and the microphone during a video call without joining the meeting. When recording stops it transcribes on the Mac, separates who is speaking and produces a title, summary, decisions and action items. Every point in the summary cites the transcript passage that backs it.

## What it does

- **Records without a bot**: system audio and microphone on two tracks, straight to disk, with pause.
- **Notes during the call**: block editor (headings, lists, tasks, `/` menu) in the main window or a floating panel that never steals focus.
- **Local transcription**: VAD, diarization and ASR with Parakeet TDT v3 (or Whisper), in Spanish and English.
- **Cited summaries**: the notes you wrote carry more weight, and it can be regenerated with another provider (OpenAI, Anthropic or Bedrock) without transcribing again.
- **History**: accent-insensitive full-text search, speaker renaming and Markdown export.

## Private by design

Audio **never leaves the Mac**: only the transcript and notes go to the configured LLM provider. API keys live in the macOS Keychain and Bedrock uses your AWS credentials. The UI is native (Rust + GPUI) and built to run on an 8 GB M1.
