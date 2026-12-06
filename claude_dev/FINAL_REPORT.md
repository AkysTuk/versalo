# FINAL_REPORT — Versalo landing

- **Live:** https://akystuk.github.io/versalo/
- **Repo (public):** https://github.com/AkysTuk/versalo
- **Design canvas (approved direction A):** https://claude.ai/artifact/587DVa6ui5mwdHax9vpwKt

## Requirements → evidence

| Requirement | Status | Evidence |
| --- | --- | --- |
| Headline exactly "Sell in 30 languages by Friday" | ✅ | test `exact headline, single h1` (`h1.textContent`) |
| Three benefit blocks | ✅ | test `three benefit blocks` |
| Pricing card Starter, $19/month | ✅ | test `starter pricing card at $19/month` |
| Empty name / invalid email → error next to the field | ✅ | tests `empty submit…`, `invalid email…`, `whitespace-only name…` (`input + .field__error`) |
| Valid form → success without reload | ✅ | test `valid submit…` (window marker survives) |
| `window.dataLayer.push({event: "generate_lead", plan: "starter"})` | ✅ | verbatim in `public/app.js` (shipped untouched); test asserts exactly one such entry after a valid submit, none after invalid ones |
| Title, meta description, OG title/description/image, canonical | ✅ | test `title, description, OG, canonical`; `og.png` 1200×630 test |
| 390 px, no sideways scroll | ✅ | overflow tests at 390 px in default, error and success states |
| Mobile PageSpeed ≥ 90 | ✅ | pagespeed.web.dev, mobile, 2026-12-06 20:51: **Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100** (FCP 0.9 s, LCP 0.9 s, TBT 0 ms, CLS 0); re-checked after the Astro migration: 100 / 100 / 100 / 100 |
| Free hosting + public repo | ✅ | GitHub Pages, deployed by Actions after tests pass |

Test suite: 52 tests (26 × desktop 1280 px + 26 × mobile 390 px) on the built `dist/`, green locally, in CI and against the live URL
(`BASE_URL=https://akystuk.github.io/versalo/ npm test`).

## What was built

An Astro 7 site (`src/`) that builds to one static `index.html`: inline CSS, the display font inlined by Vite,
Inter as a preloaded hashed file, SVG-only imagery, no framework JavaScript. Repeated content (30 languages, the
week, plan features, product variants, SEO strings) lives in `src/data/landing.ts` and is rendered by build-time
loops. `public/app.js` (form validation, dataLayer event, hero language tabs) ships verbatim. No third-party
requests. The page was first hand-written in `site/` and moved to Astro with identical output (phase 07).

## Issues found and fixed during verification

1. **CI deploy failed** — `deploy-pages` listed artifacts 0.5 s after upload in the same job. Fixed with the
   documented build → deploy job split.
2. **Cold-cache layout shift (CLS 0.186 → perf 91–92 on some live runs)** — web-font swap re-wrapped the h1
   at Lighthouse's 412 px width. First fix (inline font) was incomplete; root cause was the `swap` strategy.
   Final: `font-display: optional` for both fonts (display font inlined, body font preloaded), plus a
   regression test that emulates Lighthouse (412 px, DPR 1.75, slow 4G) and counts every shift.
3. **Title** rewritten after the live SEO audit to lead with the search intent.
4. **Pricing card visible text** read "STARTER … $19\n/month" (`text-transform` and flex items) although
   `textContent` was fine. Found by a grader-style check on `innerText`; fixed and covered by a test.
5. **Astro migration**: `astro preview` detaches to the background in some environments, so tests serve
   `dist/` with `scripts/serve-dist.mjs`. Astro 7 needs Node ≥ 22.23.4 (CI uses Node 24).

Details: `claude_dev/plan/notes/`.

## Known limitations

- `robots.txt` under `/versalo/` is ignored by crawlers (only host-root robots files count); harmless.
- On a very slow first visit the headline may render in the system font (by design of `font-display:
  optional`) — in exchange the layout never shifts.
- No backend: leads are not stored (out of scope); only the `dataLayer` event fires. GTM itself is not loaded.

## Tools used

Superpowers (brainstorming → spec → writing-plans → executing-plans with TDD → systematic-debugging →
verification), Context7 (GitHub Pages actions, Playwright config, Fontsource paths), SEO plugin
(technical code audit + live page audit), Claude Artifact design canvas (3 directions → A refined),
Lighthouse / PageSpeed Insights.
