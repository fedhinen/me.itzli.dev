---
title: "grant"
description: "Native macOS app in Rust that organizes AWS access by client and makes it usable from the official tools."
tags: ["Rust", "GPUI", "macOS", "AWS IAM Identity Center"]
date: 2026-12-18
order: 4
featured: true
lang: "en"
repo: "https://github.com/fedhinen/grant"
logo: "/assets/projects/grant-symbol.svg"
logoDark: "/assets/projects/grant-symbol-reversed.svg"
---

**grant** organizes cloud access by client, company or project and makes it reusable from the official tools: it writes standard profiles into `~/.aws/config` and opens AWS consoles in Firefox. It is built for someone who switches accounts and roles several times a day.

## How it works

- **Organizations** group profiles; **Connections** (IAM Identity Center: Start URL, region, `sso-session`) are global and any profile can use them.
- **Profile kinds**: Identity Center (SSO), IAM web (console only), AssumeRole, and existing AWS CLI profiles adopted as they are.
- **Config adoption**: on launch, every `sso-session` becomes a reusable connection and every profile lands in "Unsorted". What Grant writes is visible and predictable: the terminal keeps working with the same profile names.
- **Forms ask for the essentials first**: connection → account → role, with name, region and CLI name generated at the end.
- **Test profile** runs `aws sts get-caller-identity` and shows the account and ARN.

## Local by design

No server, no Grant account, no sync, no telemetry. The AWS CLI owns sessions, and passwords and MFA stay in the browser. The UI is native (Rust + GPUI) and keyboard-first.
