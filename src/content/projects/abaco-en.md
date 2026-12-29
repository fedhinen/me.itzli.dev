---
title: "abaco"
description: "MCP server that creates cost estimates in the official AWS, Azure and Google Cloud calculators and returns the link to share them."
tags: ["JavaScript", "MCP", "AWS", "Azure", "Google Cloud"]
date: 2026-12-29
order: 0
featured: true
lang: "en"
repo: "https://github.com/fedhinen/abaco"
logo: "/assets/projects/abaco-symbol.svg"
logoDark: "/assets/projects/abaco-symbol-dark.svg"
---

**abaco** is an [MCP](https://modelcontextprotocol.io/) server that lets an agent turn a described architecture into a **cost estimate** inside the official AWS, Azure or Google Cloud calculator. The result is a link to the provider's calculator, not a number made up by the model. It needs no cloud account or credentials.

## What it does

- **Search** services and the fields each one needs.
- **Create** an estimate and get its link. Every service is checked before saving, and the agent is told what to fix if something is wrong.
- **Import** an existing estimate from its link.
- **Read the calculated cost**: directly on Google Cloud, through Chromium on AWS and Azure.

## Code mode

Pricing an architecture takes many calls. With `MCP_CODE_MODE=1` the server exposes a `code` tool that runs a script over all the others and returns only the result, sandboxed in workerd: no network, no filesystem.

## Limits

- The calculators' APIs are undocumented and can change without notice.
- Links are public: anyone who has one can read the estimate.
- Azure and Google Cloud use list prices in USD, not negotiated ones.

abaco started as a fork of [sample-aws-pricing-calculator-mcp](https://github.com/aws-samples/sample-aws-pricing-calculator-mcp) and is not affiliated with AWS, Microsoft or Google.
