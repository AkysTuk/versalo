# CONVENTIONS.md — Coding Standards

> Since phase 07 the page is built with Astro: markup lives in `src/components/*.astro`, repeated content in
> `src/data/landing.ts`, styles in `src/styles/global.css`, untouched files in `public/`. The HTML/CSS/JS rules
> below still apply to what those produce.

## 1. Layout

```
site/                     # the deployed folder (GitHub Pages artifact) — nothing else is published
  index.html              # all markup + inline <style> (whole CSS, it is small)
  app.js                  # form validation + dataLayer + hero language tabs (deferred)
  fonts/                  # self-hosted woff2 (latin subsets only)
  og.png                  # 1200×630 Open Graph image (generated, committed)
  favicon.svg
  robots.txt
  sitemap.xml
scripts/
  og.html                 # source of the OG image
  make-og.mjs             # renders og.html → site/og.png with Playwright Chromium
  copy-fonts.mjs          # copies woff2 from node_modules/@fontsource* into site/fonts
tests/
  landing.spec.mjs        # Playwright e2e: headline, meta, form, dataLayer, 390px overflow
playwright.config.mjs
package.json              # dev tooling only (tests, OG render, local server)
.github/workflows/deploy.yml
claude_dev/               # specs, design reference, plan (this folder)
README.md
```

## 2. HTML

- Semantic landmarks: `header`, `main`, `section[aria-labelledby]`, `footer`. One `<h1>`.
- Every interactive element is a real `<a href>`, `<button>` or `<input>` with a `<label>`.
- Decorative SVG: `aria-hidden="true" focusable="false"`.
- Inline SVG only; no `<img>` above the fold (keeps LCP = the `<h1>` text).
- Attribute order: `id`, `class`, then the rest. Double quotes. 2-space indent.

## 3. CSS

- One inline `<style>` in `<head>`. Custom properties from DESIGN_SYSTEM.md on `:root`.
- Class naming: simple BEM-ish (`.hero`, `.hero__card`, `.btn`, `.btn--primary`, `.field--invalid`).
- Mobile-first-agnostic: fluid by default (`clamp`, `flex-wrap`, `auto-fit`), media queries only for small tweaks.
- `prefers-reduced-motion: reduce` disables transitions.
- No `!important`, no frameworks, no resets beyond a short modern reset.

## 4. JavaScript

- Plain ES2020, no dependencies, no build step. `app.js` loaded with `defer`.
- `'use strict'` IIFE; no globals except `window.dataLayer`.
- The dataLayer call is written **verbatim**: `window.dataLayer.push({event: "generate_lead", plan: "starter"});`
- Never use `innerHTML` with user input — `textContent` only.
- Progressive enhancement: the page reads fine with JS off.

## 5. Testing & quality gates (all must pass before each commit that touches `site/`)

1. `npm test` — Playwright e2e (Chromium) green.
2. Lighthouse mobile (local, `npm run lh`) — Performance ≥ 95 locally (buffer for PSI variance), Accessibility, Best Practices, SEO ≥ 95.
3. HTML has no console errors (asserted in tests).

## 6. Git

- Branch `main`; conventional commits: `feat(NN-name): …`, `fix: …`, `docs: …`, `chore: …`.
- Commit after every plan phase. Deviations from a plan file → `claude_dev/plan/notes/NN-notes.md`.
