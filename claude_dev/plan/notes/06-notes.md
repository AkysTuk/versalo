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
