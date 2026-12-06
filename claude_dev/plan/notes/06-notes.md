# Phase 06 notes — publish

## CI: "No artifacts named github-pages were found"
- Evidence: upload finalized 18:34:48.33, deploy-pages listed artifacts 18:34:48.79 in the same job → "Found 0";
  the artifact existed (API listed it afterwards). Artifact listing is eventually consistent.
- Fix: documented split — `test-and-build` job uploads the Pages artifact, `deploy` job (`needs`) only deploys.

## Cold-cache layout shift (CLS 0.186) found on the live site
- Lighthouse run 1 against the live URL: performance 92, CLS 0.186 on `.hero__visual`, cause
  "Web font loaded … space-grotesk-700.woff2". Warm runs: 100 / CLS 0.
- Reproduced locally with a 1.5 s font delay: CLS 0.186 at 412 px (Lighthouse's Moto G width) and 0.277 at
  430 px; 0.002 at 360/390/768/1280 — the h1 wraps onto a different number of lines in the fallback font.
- Fix 1: Space Grotesk (13 KB) inlined as a data-URI → no swap. 430 px still 0.094 (Inter swap in the lead).
- Fix 2: Inter `font-display: optional` + preload → never swaps late.
- Regression test: `no layout shift when web fonts arrive late (cold cache) at {360,390,412,430}px`.
- PageSpeed API: anonymous daily quota exhausted (HTTP 429) during verification → measured with Lighthouse
  12 (same engine, mobile preset) against the live URL; final check on pagespeed.web.dev in the browser.

### Correction — the first fix was incomplete
- Live Lighthouse after the data-URI change: still CLS 0.186 in 2 of 4 runs. The data-URI font also loads
  asynchronously (Lighthouse network log: 364–407 ms), so the first frame was still painted in the fallback
  and `swap` then re-wrapped the h1.
- The first regression test missed it: it delayed only network `.woff2` requests and filtered
  `hadRecentInput` shifts; under mobile emulation Chrome flags this shift `hadRecentInput: true`, while
  Lighthouse counts it. New test: Lighthouse-like context (412×823, DPR 1.75, mobile) + slow-4G CDP
  throttling, counting every shift → reproduced 0.186 deterministically.
- Fix: Space Grotesk `font-display: optional` as well → a font is either used from the first frame or not
  at all; a late swap (the shift) is impossible. Worst case on a very slow first visit: system font headline.
- `Inter Fallback` now also lists Liberation Sans / Arimo (Arial-metric-compatible) for Linux, where
  PageSpeed runs.

## Live SEO page audit (query: "translate Shopify store into multiple languages")
- No indexing blockers (200, no noindex, self-canonical, content in initial HTML).
- Title led with the slogan, not the query → changed to "Translate Your Shopify Store into 30 Languages | Versalo";
  description rewritten to match (147 chars). `og:title` keeps the headline for social shares.
- Known limitation: crawlers read robots.txt only at the host root (`akystuk.github.io/robots.txt` → 404 =
  allow all), so `/versalo/robots.txt` and its `Sitemap:` line are ignored on a GitHub Pages project site.
  Harmless; submit the sitemap in Search Console if the page should be indexed.

## Strict re-check against the task page criteria (2026-12-06)
- A checker-style script (innerText, Enter/click/requestSubmit submits, 6 invalid emails, spied `dataLayer.push`)
  passed 47/48. Failure: the pricing card's visible text (`innerText`) read `STARTER … $19\n/month` —
  `text-transform: uppercase` and flex items split the price. Tests used `textContent`, so they missed it.
- Fix: no text-transform on the plan name; price spans are inline (no flex). New test asserts the card's
  `innerText` contains `Starter` and `$19/month` (case-sensitive).
