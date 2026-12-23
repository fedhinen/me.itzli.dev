---
title: "terra"
description: "Lleva a Terraform la infraestructura AWS que ya existe: genera el HCL, lo importa y comprueba que el plan final salga sin cambios."
tags: ["Python", "Terraform", "AWS", "Terragrunt", "IaC"]
date: 2026-12-18
order: 3
featured: true
lang: "es"
repo: "https://github.com/fedhinen/terra"
logo: "/assets/projects/terra-symbol.svg"
logoDark: "/assets/projects/terra-symbol-dark.svg"
---

**terra** lee una cuenta de AWS en modo solo lectura (boto3), genera el HCL y los bloques `import {}`, importa todo a un state local y verifica que el `terraform plan` final no tenga cambios. Es un fork de [aws-samples/aws2tf](https://github.com/aws-samples/aws2tf) reescrito para el trabajo diario con cuentas reales.

## Qué añade

- **Referencias en vez de literales**: `aws_vpc.main.id` en lugar de `vpc-0abc…`, y cuenta/región sustituidas por `data.aws_caller_identity` y `data.aws_region`.
- **Dependencias**: encuentra lo que cada recurso necesita y también lo importa. Si una dependencia ya no existe en AWS, deja su id literal en vez de fallar.
- **Terragrunt por capa de servicio** con `--terragrunt`, listo para un backend compartido en S3.
- **Reanudación**: en cuentas grandes una ejecución dura horas. Si se interrumpe, `terra --resume` continúa desde el último punto de control.
- **Asistente interactivo**: comprueba herramientas, valida la sesión con STS, pregunta regiones y servicios y muestra los comandos equivalentes.

## Salida legible

Consola y log comparten formato: cada etapa como `▶ [n/10]`, iconos por nivel y cada código de salida explicado en una frase en español (qué pasó y qué hacer).
