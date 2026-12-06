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
| `window.dataLayer.push({event: "generate_lead", plan: "starter"})` | ✅ | verbatim in `site/app.js`; test asserts exactly one such entry after a valid submit, none after invalid ones |
| Title, meta description, OG title/description/image, canonical | ✅ | test `title, description, OG, canonical`; `og.png` 1200×630 test |
| 390 px, no sideways scroll | ✅ | overflow tests at 390 px in default, error and success states |
| Mobile PageSpeed ≥ 90 | ✅ | pagespeed.web.dev, mobile, 2026-12-06 20:51: **Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100** (FCP 0.9 s, LCP 0.9 s, TBT 0 ms, CLS 0) |
| Free hosting + public repo | ✅ | GitHub Pages, deployed by Actions after tests pass |

Test suite: 50 tests (25 × desktop 1280 px + 25 × mobile 390 px), green locally, in CI and against the live URL
(`BASE_URL=https://akystuk.github.io/versalo/ npm test`).

## What was built

Static `site/`: one `index.html` (inline CSS, inlined display font), `app.js` (3.9 KB, form + dataLayer +
hero language tabs), Inter woff2, `og.png`, favicon, robots, sitemap, JSON-LD `SoftwareApplication` offer.
No framework, no build step, no third-party requests.

## Issues found and fixed during verification

1. **CI deploy failed** — `deploy-pages` listed artifacts 0.5 s after upload in the same job. Fixed with the
   documented build → deploy job split.
2. **Cold-cache layout shift (CLS 0.186 → perf 91–92 on some live runs)** — web-font swap re-wrapped the h1
   at Lighthouse's 412 px width. First fix (inline font) was incomplete; root cause was the `swap` strategy.
   Final: `font-display: optional` for both fonts (display font inlined, body font preloaded), plus a
   regression test that emulates Lighthouse (412 px, DPR 1.75, slow 4G) and counts every shift.
3. **Title** rewritten after the live SEO audit to lead with the search intent.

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
