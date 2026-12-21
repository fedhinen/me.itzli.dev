---
title: "terra"
description: "Brings existing AWS infrastructure into Terraform: generates the HCL, imports it and checks that the final plan has no changes."
tags: ["Python", "Terraform", "AWS", "Terragrunt", "IaC"]
date: 2026-12-18
order: 2
featured: true
lang: "en"
repo: "https://github.com/fedhinen/terra"
logo: "/assets/projects/terra-symbol.svg"
logoDark: "/assets/projects/terra-symbol-dark.svg"
---

**terra** reads an AWS account read-only (boto3), generates the HCL and `import {}` blocks, imports everything into a local state and verifies that the final `terraform plan` has no changes. It is a fork of [aws-samples/aws2tf](https://github.com/aws-samples/aws2tf) reworked for day-to-day use on real accounts.

## What it adds

- **References instead of literals**: `aws_vpc.main.id` rather than `vpc-0abc…`, and account/region replaced with `data.aws_caller_identity` and `data.aws_region`.
- **Dependencies**: finds what each resource needs and imports it too. If a dependency no longer exists in AWS, it keeps the literal id instead of failing.
- **Terragrunt by service layer** with `--terragrunt`, ready for a shared S3 backend.
- **Resume**: on large accounts a run takes hours. If it is interrupted, `terra --resume` continues from the last checkpoint.
- **Interactive wizard**: checks tooling, validates the session with STS, asks for regions and services and shows the equivalent commands.

## Readable output

Console and log share one format: each stage as `▶ [n/10]`, per-level icons, and every exit code explained in one sentence (what happened and what to do).
