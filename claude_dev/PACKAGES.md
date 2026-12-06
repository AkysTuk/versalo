# PACKAGES.md — Tooling

The shipped site has **zero runtime dependencies**. npm is used only for dev tooling.

| package | type | why |
| --- | --- | --- |
| `@playwright/test` | dev | e2e tests (form, dataLayer, meta, 390 px overflow) and OG image rendering |
| `@fontsource/space-grotesk` | dev | source of the self-hosted `space-grotesk-latin-700-normal.woff2` |
| `@fontsource-variable/inter` | dev | source of the self-hosted `inter-latin-wght-normal.woff2` |
| `http-server` | dev | static server for tests and local Lighthouse (`npx http-server site -p 4173`) |
| `lighthouse` (via `npx`) | dev | local mobile performance audit, uses installed Google Chrome |

## Assistant tooling used for this task (per the brief)

| tool | used for |
| --- | --- |
| **Superpowers** skills | process: brainstorming → spec → writing-plans → TDD → verification-before-completion |
| **Context7** | up-to-date docs before writing config/code: GitHub Pages actions, Playwright config, Fontsource paths |
| **SEO plugin** (`seo-audit`) | `technical-seo-code-audit` on the local code, `seo-page-audit` on the live URL |
| **Claude Artifact** (Design canvas) | design exploration of 3 directions, direction A refined and approved: https://claude.ai/artifact/587DVa6ui5mwdHax9vpwKt |
| **web-vitals-auditor** | Lighthouse mobile/desktop runs and interpretation |

## External services

- GitHub (public repo `AkysTuk/versalo`) + GitHub Pages (source: GitHub Actions).
- pagespeed.web.dev for the official mobile score after deploy.
