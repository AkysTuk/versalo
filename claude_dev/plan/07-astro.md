# Phase 07 — Migrate to Astro (2026-12-06)

**Why:** repeated markup (30 language chips, 5 day cards, plan features, icons, product variants) was
copy-pasted. Loops belong at build time, not in the browser: client-side rendering would hide content from
crawlers/link-preview bots and the automated checker if it doesn't run JS, and would add layout shift.
Astro is also the stack named in the vacancy.

**Result:** same URL, same hosting (GitHub Pages), same HTML contract — all 52 tests unchanged and green.

| Before | After |
| --- | --- |
| `site/index.html` (hand-written, 45 KB) | `src/pages/index.astro` + 11 components + `src/data/landing.ts` |
| inline `<style>` with a hand-pasted base64 font | `src/styles/global.css`; Vite inlines the 13 KB font (`assetsInlineLimit: 16 KB`), Inter emitted hashed |
| product variants duplicated in `app.js` | rendered once from `landing.ts`, also emitted as `#product-data` JSON read by `app.js` |
| deploy `site/` | `astro build` → tests on `dist/` → deploy `dist/` |

Config: `site: 'https://akystuk.github.io'`, `base: '/versalo'`, `build.inlineStylesheets: 'always'`.
`app.js` stays in `public/` (`<script is:inline>`) so the `dataLayer.push` statement ships verbatim.

Deviations / gotchas:
- Astro 7.4 needs Node ≥ 22.23.4 → CI uses Node 24; locally Homebrew Node 23.6.1.
- `astro preview` detached into the background in this (agent) environment, so Playwright's `webServer`
  saw it exit. Replaced with `scripts/serve-dist.mjs` (foreground, serves `dist/` under `/versalo/`).

Verification: `npm test` 52/52; local Lighthouse mobile 100/100/100/100 (CLS 0); `og.png` re-render is
byte-identical; screenshots at 390/1280 match the pre-migration page.
