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
| Mobile PageSpeed ≥ 90 | static HTML, inline CSS, 3 KB deferred JS, self-hosted subset fonts, SVG only |
| Free hosting + public repo | GitHub Pages via `.github/workflows/deploy.yml` |

## Structure

```
site/            deployed as-is (index.html, app.js, fonts/, og.png, favicon.svg, robots.txt, sitemap.xml)
tests/           Playwright e2e — runs on desktop (1280) and mobile (390) viewports
scripts/         og.html + make-og.mjs (renders site/og.png), copy-fonts.mjs
claude_dev/      spec, design system, approved design reference, implementation plan
```

No framework and no build step: the folder `site/` is what gets published.

## Run locally

```bash
npm install
npx playwright install chromium
npm test            # e2e tests (starts a local server on :4173)
npm run serve       # http://127.0.0.1:4173
npm run og          # re-render site/og.png
BASE_URL=https://akystuk.github.io/versalo/ npm test   # run the suite against the live site
```

Every push to `main` runs the tests in GitHub Actions and deploys `site/` to GitHub Pages only if they pass.
