---
title: "ome"
description: "Personal and couples finance app built on double-entry accounting: accounts, purchases, cards, budgets and goals."
tags: ["Flutter", "TypeScript", "Hono", "Cloudflare Workers", "D1"]
date: 2026-12-29
order: 0
featured: true
lang: "en"
link: "https://ome.itzli.dev"
logo: "/assets/projects/ome-symbol.svg"
logoDark: "/assets/projects/ome-symbol-dark.svg"
---

**ome** is an app for managing personal and shared finances as a couple. I built it to solve a problem of my own: knowing how much I have, how much I owe and where the money goes. *Ōme* means "two" in Nahuatl, and underneath it uses **double-entry accounting**: every transaction leaves one account and lands in another.

## What it does

- **Accounts**: money, income, expenses, credit and loans, with totals per currency.
- **Split purchases**: a single receipt can be groceries and household, without entering it twice.
- **Cards and transfers**: paying off a card or moving money doesn't show up as another expense.
- **Budgets and savings goals**, calculated from transactions and balances.
- **Summary** of income and expenses by week or month.

## As a couple

Each person keeps their own accounts and chooses which ones to share; nothing is shared by default. Budgets and goals can be personal or belong to both. This part is already in the API; its screens in the app are still pending.

## How it's built

The app is Flutter. The API runs on Cloudflare Workers with Hono, Drizzle and D1, and the website is built with Astro. The code is private.

For now it installs on Android, using the APK available at [ome.itzli.dev](https://ome.itzli.dev). The app and its website are in Spanish.
