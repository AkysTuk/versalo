# Versalo Landing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a one-page Versalo landing (direction A) to GitHub Pages that passes every automated check in `claude_dev/PROJECT.md` §2 and scores ≥ 90 on mobile PageSpeed.

**Architecture:** A static `site/` folder — one `index.html` with inline CSS, one deferred `app.js` (form + dataLayer + hero tabs), self-hosted woff2 fonts, SVG-only imagery, generated `og.png`. Dev tooling (Playwright, http-server, Lighthouse) lives in `package.json` and never ships. GitHub Actions runs the tests, then deploys `site/` to Pages.

**Tech Stack:** HTML5, CSS custom properties, vanilla ES2020, Node 22, @playwright/test, http-server, Lighthouse, GitHub Actions (checkout@v6, configure-pages@v5, upload-pages-artifact@v4, deploy-pages@v4).

## Global Constraints

- Headline, exactly: `Sell in 30 languages by Friday` — the only `<h1>`; `h1.textContent` equals it exactly.
- Exactly three benefit blocks: `#benefits article` count = 3.
- Pricing card text contains `Starter` and `$19/month`.
- On valid submit the page runs exactly `window.dataLayer.push({event: "generate_lead", plan: "starter"})` — once, verbatim in `site/app.js`.
- Errors render in an element directly after the field's `<input>` (`input + .field__error`).
- Success without reload (`preventDefault`).
- Canonical / og:url: `https://akystuk.github.io/versalo/`; og:image: `https://akystuk.github.io/versalo/og.png` (1200×630).
- At 390 px viewport: `document.documentElement.scrollWidth <= 390` in every UI state.
- All asset URLs relative (`app.js`, `fonts/…`) — the site lives under `/versalo/`.
- No third-party requests at runtime.
- Visual source: `claude_dev/design/approved-direction-A.dc.html`; tokens: `claude_dev/DESIGN_SYSTEM.md`; copy: `claude_dev/PROJECT.md` §4.

## Phases

| # | Phase | File | Output |
| --- | --- | --- | --- |
| 01 | Tooling | `01-tooling.md` | package.json, Playwright config, fonts copied, smoke test |
| 02 | Markup & styles | `02-markup.md` | full `site/index.html` (static), content + meta + 390 px tests green |
| 03 | Behaviour | `03-behaviour.md` | `site/app.js`: form validation, dataLayer, hero tabs — tests green |
| 04 | SEO & social assets | `04-seo-assets.md` | og.png generator, favicon, robots, sitemap, JSON-LD; SEO code audit |
| 05 | Performance | `05-performance.md` | Lighthouse mobile ≥ 95 locally |
| 06 | Publish | `06-publish.md` | public repo, Actions deploy, live checks (PSI mobile ≥ 90, SEO page audit), README, FINAL_REPORT |

After each phase: `npm test` green → commit `feat(NN-name): <summary>`.
Deviations → `claude_dev/plan/notes/NN-notes.md`.
