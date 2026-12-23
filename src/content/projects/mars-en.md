---
title: "mars"
description: "Go TUI for opening AWS Systems Manager sessions without remembering the aws ssm start-session syntax."
tags: ["Go", "AWS SSM", "TUI", "CLI"]
date: 2026-12-20
order: 2
featured: true
lang: "en"
repo: "https://github.com/fedhinen/mars"
logo: "/assets/projects/mars-symbol.svg"
logoDark: "/assets/projects/mars-symbol-dark.svg"
---

**mars** is a terminal interface for AWS Systems Manager sessions: pick a profile, region and instance, then start a shell, a port forward or a tunnel to a remote host. No copying instance IDs, no hand-written `aws ssm start-session` commands.

## What it does

- **Drill-down navigation**: profile → region → SSM-online instances → action. Fuzzy filtering with `/` and keyboard shortcuts in every view.
- **Three session types**: interactive shell, port forwarding to the instance, and port forwarding *through* the instance to another host.
- **Remote-host discovery** in the instance's VPC: RDS/Aurora, DocumentDB, ElastiCache and Amazon MQ, plus manually configured targets or any host you type.
- **Bookmarks**: any running session can be saved by name and shows up on the home view. A bookmark can start several tunnels in parallel.
- **Painless SSO**: when the IAM Identity Center session has expired, it runs `aws sso login` once and retries.
- `--dry-run` prints the exact AWS CLI command without starting anything.

## Technical choices

Profiles, regions, instances and discovery use the **AWS SDK for Go v2** directly; the AWS CLI is only used to start the session and for SSO login. Requests run in the background so the UI never blocks, and results are cached with a configurable TTL.

The UI follows the terminal's light or dark background, degrades from TrueColor to ANSI and never relies on color alone. When output is redirected it falls back to numbered prompts so ANSI sequences never leak into a pipeline.

Binaries are published to GitHub Releases automatically on every merge to `main`.
