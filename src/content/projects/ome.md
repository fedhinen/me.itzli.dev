---
title: "ome"
description: "App de finanzas personales y en pareja con contabilidad de doble partida: cuentas, compras, tarjetas, presupuestos y metas."
tags: ["Flutter", "TypeScript", "Hono", "Cloudflare Workers", "D1"]
date: 2026-12-29
order: 0
featured: true
lang: "es"
link: "https://ome.itzli.dev"
logo: "/assets/projects/ome-symbol.svg"
logoDark: "/assets/projects/ome-symbol-dark.svg"
---

**ome** es una app para llevar las finanzas personales y en pareja. La hice para resolver un problema mío: saber cuánto tengo, cuánto debo y en qué se va el dinero. *Ōme* significa "dos" en náhuatl, y por dentro usa **contabilidad de doble partida**: cada movimiento sale de una cuenta y llega a otra.

## Qué hace

- **Cuentas**: dinero, ingresos, gastos, créditos y préstamos, con totales por moneda.
- **Compras repartidas**: un solo ticket puede ser despensa y hogar, sin anotarlo dos veces.
- **Tarjetas y transferencias**: pagar la tarjeta o mover dinero no aparece como otro gasto.
- **Presupuestos y metas de ahorro**, calculados a partir de los movimientos y saldos.
- **Resumen** de ingresos y gastos por semana o por mes.

## En pareja

Cada quien conserva sus cuentas y elige cuáles comparte; nada se comparte por defecto. Los presupuestos y las metas pueden ser personales o de los dos. Esta parte ya está en la API; sus pantallas en la app siguen pendientes.

## Cómo está hecho

La app es Flutter. La API corre en Cloudflare Workers con Hono, Drizzle y D1, y el sitio está hecho con Astro. El código es privado.

Por ahora se instala en Android, con el APK que se descarga desde [ome.itzli.dev](https://ome.itzli.dev).
