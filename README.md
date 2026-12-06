# Versalo — landing page

One-page landing for **Versalo**, a fictional Shopify app that translates a store into 30 languages in one click.

**Live:** https://akystuk.github.io/versalo/

## Requirements → implementation

| Requirement | Where |
| --- | --- |
| Headline exactly “Sell in 30 languages by Friday” | `site/index.html` — the only `<h1>` |
| Three benefit blocks | `#benefits` — three `<article>` cards |
| Pricing card: Starter, $19/month | `#pricing .price-card` |
| Signup form (name, email), errors next to fields, success without reload | `#signup-form` + `site/app.js` |
| `window.dataLayer.push({event: "generate_lead", plan: "starter"})` on success | `site/app.js` (exactly once per signup) |
| Title, meta description, OG title/description/image, canonical | `<head>` of `site/index.html`, `site/og.png` (1200×630) |
| 390 px wide, no sideways scroll | fluid flex/grid layout; asserted in tests (mobile project) |
| Mobile PageSpeed ≥ 90 | static HTML from Astro (zero framework JS), inline CSS, 4 KB deferred JS, inlined/preloaded fonts, SVG only |
| Free hosting + public repo | GitHub Pages via `.github/workflows/deploy.yml` (`astro build` → tests → deploy `dist/`) |

## Structure

```
src/
  data/landing.ts        all repeated content (30 languages, week, plan, product variants, SEO strings)
  layouts/Base.astro     <head>: title, meta, OG, canonical, JSON-LD, dataLayer init, app.js
  components/            Header, Hero, ProductPreview, Week, Benefits/Benefit, Languages, Pricing, SignupForm
  styles/global.css      design tokens + styles (inlined into <head> at build)
  assets/fonts/          Space Grotesk (inlined as data-URI by Vite) and Inter (hashed file, preloaded)
public/                  copied verbatim: app.js (form, dataLayer, tabs), og.png, favicon, robots, sitemap
tests/                   Playwright e2e — desktop (1280) and mobile (390) viewports, run on the built dist/
scripts/                 serve-dist.mjs (serves dist/ under /versalo/), og.html + make-og.mjs, copy-fonts.mjs
claude_dev/              spec, design system, approved design reference, implementation plan, notes
```

Astro renders every loop at build time: the browser gets plain static HTML and no framework JavaScript.
`public/app.js` is shipped untouched, so the `dataLayer.push` line is byte-for-byte the one in the repo.

## Run locally

Requires Node ≥ 22.23.4 (Astro 7).

```bash
npm install
npx playwright install chromium
npm run dev         # http://localhost:4321/versalo/
npm test            # astro build + e2e tests against dist/ served at http://127.0.0.1:4321/versalo/
npm run og          # re-render public/og.png
BASE_URL=https://akystuk.github.io/versalo/ npx playwright test   # run the suite against the live site
```

Every push to `main` builds with Astro, runs the tests in GitHub Actions and deploys `dist/` to GitHub Pages only if they pass.
