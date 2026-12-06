# Phase 05 notes — Lighthouse (local, mobile emulation, Lighthouse 12.8.2)

| category | score |
| --- | --- |
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

FCP 1.4 s · LCP 1.5 s · CLS 0 · TBT 0 ms · Speed Index 1.8 s

Audits under 0.9 are artefacts of the local `http-server` (no gzip, `-c-1` = no-store which also blocks bfcache):
`uses-text-compression`, `bf-cache`, `document-latency-insight`, `network-dependency-tree-insight`.
GitHub Pages serves gzip/brotli with cache headers. `unminified-css` (inline CSS ~10 KB) is a few hundred
bytes of savings — not worth a build step. No code changes in this phase.
