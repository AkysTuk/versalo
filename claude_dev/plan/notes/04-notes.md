# Phase 04 notes

## SEO code audit (seo-audit:technical-seo-code-audit) — 2026-12-06

No indexing blockers. Two low-impact observations, accepted:

1. **Structured data price is duplicated from the visible price** — `site/index.html` JSON-LD `"price":"19"`
   vs the pricing card `<span class="price__amount">$19</span>`. A single static page with one plan;
   a test (`JSON-LD offer is Starter $19`) guards the value. No templating added (YAGNI).
2. **No custom 404 page** — GitHub Pages serves its default 404 with a real 404 status, so there is no
   soft-404 risk. Not needed for a one-page site.

## Deviations from plan

- Title shortened to `Sell in 30 languages by Friday | Versalo for Shopify` (52 chars) so the headline
  leads and it stays under ~60 chars.
- OG image: card rows use shorter product names so nothing wraps at 1200×630.
- `[hidden] { display: none !important; }` is the single `!important` (standard reset idiom, keeps
  `hidden` working on elements that also have a `display` rule) plus the reduced-motion override.
