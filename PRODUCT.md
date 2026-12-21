# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: recruiters and hiring managers** evaluating Victor for cloud/AWS engineering roles. They arrive from a job application, LinkedIn or a shared link, usually scanning in 30–60 seconds. Their job: confirm role and seniority, verify certifications, see real experience and outcomes, and get to the CV or a contact channel.

Secondary (not prioritized): technical peers arriving via the open-source tools (mars, terra, grant) or the blog.

## Product Purpose

Personal portfolio of Victor Ruiz at me.itzli.dev. It presents who he is, where he has worked, what he has built, and which credentials he holds, so a hiring decision-maker can move him forward. Success: a recruiter leaves knowing his role and credentials and either opens the CV or makes contact.

The site is expected to grow, mainly in certifications and secondarily in projects; every section must hold many more entries than it holds today.

## Positioning

**Cloud & Fullstack engineer.** Day job is AWS operations consulting (Xaldigital: Well-Architected reviews, landing zones for a banking client, FinOps cutting a trading platform's spend from ~10.4k to under 8k), backed by a fullstack product background (MecanicaMX: CFDI 4.0 invoicing, Cloudflare Queues, n8n). The differentiator is that he both operates AWS and builds his own tooling for it: mars, terra and grant are open-source AWS tools he wrote.

## Operating Context

- Visitors compare him against other candidates, often on a phone between tasks or on a desktop next to an applicant tracker.
- The CV (`public/cv.pdf`) is the artifact recruiters forward internally.
- Certifications are checked against the issuer's official verification pages (Credly, CertMetrics, Coursera).

## Capabilities and Constraints

- **Bilingual, always:** Spanish is the default (root routes), English lives under `/en/`. Every new section, page and string ships in both languages (`src/i18n/ui.ts`, paired content files).
- **Static only:** Astro 5 SSG deployed to GitHub Pages via GitHub Actions. No backend, server forms or database.
- **Content collections** (`src/content/config.ts`): `certifications` (JSON: name, issuer, image, url, date, expires, credentialId, earlyAdopter, featured), `projects` (Markdown with order, logo/logoDark, repo, tags), `blog`.
- Terminology: "Certificaciones / Certifications", "Experiencia", "Proyectos", "Educación", "Blog".
- LinkedIn: https://www.linkedin.com/in/itzli (single source: `src/lib/site.ts`).

## Brand Commitments

- Name: Victor Ruiz; handle and domain: fedhinen / me.itzli.dev; GitHub: github.com/fedhinen.
- Project identities mars, terra and grant have their own logo marks (`public/assets/projects/`, light and dark variants) and are written in lowercase.
- LinkedIn is a contact channel (hero, closing "Hablemos" block, footer, JSON-LD).

## Evidence on Hand

- 7 certifications with official badge images in `public/assets/certifications/` and verification URLs: AWS Cloud Practitioner, AWS AI Practitioner, AWS AI Business Strategist (Early Adopter), Fortinet NSE 1/2/3, Meta Full-Stack Engineer.
- 3 projects with detail pages and repos: mars, terra, grant.
- Work history and quantified outcomes in `public/llms.txt` and `src/components/Experience.astro`.
- CV at `public/cv.pdf`. One blog post (HTB Cap write-up).
- No testimonials, references or client logos exist; do not invent them.

## Product Principles

1. **Credentials are proof, not decoration.** Every certification links to its official verification; nothing unverifiable is shown. Expired credentials are never shown as current.
2. **Answer the recruiter first.** Role, credentials and a contact path must be reachable within seconds, on any device.
3. **Built to grow.** Sections are designed for the 20th certification and the 10th project, not for today's count.
4. **Show outcomes, not adjectives.** Prefer concrete results (numbers, named tools, shipped projects) over self-description.
5. **Parity across languages.** Spanish and English are equal citizens; switching language keeps the visitor's place.

## Accessibility & Inclusion

Target WCAG 2.2 AA in both light and dark themes; honor `prefers-reduced-motion`; full keyboard navigation.
