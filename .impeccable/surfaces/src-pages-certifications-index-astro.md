---
version: 1
slug: "src-pages-certifications-index-astro"
primary_target: "src/pages/certifications/index.astro"
related_targets: ["src/components/Certifications.astro","src/components/Hero.astro"]
---

# Certificaciones: resumen en inicio, /certifications bilingüe, insignias del hero

Mode: Read. Audience: recruiters verifying credentials in 30–60 s, often on a phone.
Job: see which issuers back Victor (AWS first), how far he went in each, and that every credential is current and verifiable.
Scope: Certifications.astro (home summary), Hero badges (+N), nav link, /certifications and /en/certifications, ui.ts strings, schema (tier, track, issuerGroup; featured removed).
Decisions: one card per issuer on home (max 6); tracks (Fortinet NSE) as one entry with steps 1·2·3, each step its own verification link; rank inside issuer = official tier, then most recent; issuer order fixed AWS → Fortinet → Meta, unknown issuers after; expired move to "Historial" on /certifications only; expiring < 90 days get a quiet notice; no-expiry says so; Meta grouped as "Meta" (via Coursera); no scheduled rebuild (status computed at build).
Anti-goals: logo wall, skill bars, unverifiable badges, nested cards.

## Direction contract

- THESIS: Credentials read as a ledger of issuers and ladders, not a sticker wall; the category default (flat badge grid sorted by date) is refused.
- OWN-WORLD: Incumbent world unchanged: cool-white/navy grounds, teal primary, coral accent used only for markers, Inter text, JetBrains Mono strictly for dates, IDs and step numbers, card-soft surfaces with full borders.
- STORY: Recruiter sees issuers in order, sees the top level reached in each and that it is valid until a date, clicks through to the official verification, and opens /certifications for the full ledger.
- FIRST VIEWPORT: /certifications opens with H1, one sentence, and a mono tally (N active · M issuers); the AWS block starts above the fold with its top credential row; home summary shows issuer cards in one row of three on desktop with "Ver todas (N)" beside the heading.
- FORM: issuer-grouped ledger with step ladders, extending the incumbent site's world (no new world); seed: none (pinned) "Rediseño agrupado por emisor, con progresión (NSE 1→2→3)", "Página /certifications bilingüe, máximo 3–6 en el inicio y vencimientos visibles", "Insignias del hero con '+N'". Issuer jump pills under the header are part of the first viewport.
- FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
