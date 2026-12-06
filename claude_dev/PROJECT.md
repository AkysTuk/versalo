# PROJECT.md — Product Specification

## 1. What is this

**Versalo** (a fictional product) translates a Shopify store into 30 languages in one click.
This repo is a **one-page marketing landing** for Shopify store owners, built as a test task.
An automated checker opens the live page and verifies the requirements below, so the page
must stay online and every requirement must be satisfied *literally*.

- Live URL (canonical): `https://akystuk.github.io/versalo/`
- Repo (public): `https://github.com/AkysTuk/versalo`
- Hosting: GitHub Pages, deployed by a GitHub Actions workflow (`astro build` → tests → `dist/`). Migrated from hand-written `site/` to Astro 7 on 2026-12-06 (see `plan/07-astro.md`).
- Visual source of truth: `claude_dev/design/approved-direction-A.dc.html`
  (direction **A · Clean Signal**, approved in the design canvas
  https://claude.ai/artifact/587DVa6ui5mwdHax9vpwKt#artboard-Main).

## 2. Hard requirements (from the brief — checked automatically)

| # | Requirement | How we satisfy it |
| --- | --- | --- |
| R1 | Headline, exactly: `Sell in 30 languages by Friday` | The page's only `<h1>`, text content exactly that string (the marker highlight is a `<mark>` inside it — `h1.textContent` must still equal the string, no extra spaces). |
| R2 | Three benefit blocks, own copy | Three `<article>` blocks in the "benefits" section (copy in §4). |
| R3 | Pricing card: Starter, $19/month | One card containing the words `Starter` and `$19/month` (price rendered as `$19` + `/month` in the same element so text reads `$19/month`). |
| R4 | Signup form: name + email; empty name or invalid email → error **next to the field**; valid → success message **without reload** | `<form novalidate>`; JS validation; per-field error `<p>` directly under each input, linked with `aria-describedby`, `aria-invalid="true"`; `preventDefault()` on submit; form replaced by a success panel. |
| R5 | On successful signup run exactly `window.dataLayer.push({event: "generate_lead", plan: "starter"})` | `window.dataLayer = window.dataLayer \|\| []` in `<head>`; on success the code calls that exact statement **once** (form is removed after success, so no double push). Nothing else is pushed to `dataLayer`. |
| R6 | Title, meta description, OG title/description/image, canonical | All in `<head>`; `og:image` is an **absolute** URL to a 1200×630 PNG; plus `og:url`, `og:type`, `twitter:card`. |
| R7 | Works at 390 px, no sideways scroll | Fluid layout, `flex-wrap`, `min-width: 0`, no fixed widths > viewport; Playwright test asserts `scrollWidth <= 390`. |
| R8 | Mobile PageSpeed ≥ 90 | Static HTML, inline CSS, one small deferred JS file, self-hosted subset fonts, no third-party requests, SVG-only imagery. Verified with Lighthouse locally and pagespeed.web.dev after deploy. |
| R9 | Published free + public repo | GitHub Pages + public GitHub repo. |

## 3. Page structure (top → bottom)

1. **Header** — logo (inline SVG + "Versalo"), link "Pricing" (`#pricing`), button "Get started" (`#signup`).
2. **Hero** — pill "New · Shopify app · one-click translation"; `<h1>` (R1) with "30 languages" in a yellow marker; subcopy; CTA "Start for $19/month" → `#signup`; secondary link "How Friday works →" → `#week`; three trust ticks. Right side: **interactive product card** with EN / DE / FR / JA tabs switching title, price, description, CTA and URL; floating chips "hreflang ✓", "Checkout translated ✓".
3. **Week timeline** (`#week`, dark) — "Monday you install. Friday you sell worldwide." MON Install → TUE Translate → WED Review → THU Publish → FRI Sell (Friday highlighted).
4. **Benefits** (R2) — "Go international without a translation project"; three bento cards each with a mini visual: *One click, whole store* · *Found on every Google* · *Always in sync*.
5. **Languages** — "All 30, written the way locals write": 30 chips, native names (Arabic & Hebrew `dir="rtl"`, each chip carries `lang`).
6. **Pricing + Signup** (`#pricing`, `#signup`) — blue Starter card (R3) next to the form (R4/R5).
7. **Footer** — © 2026 Versalo · A fictional product.

## 4. Copy (final)

- Hero sub: "Versalo translates your whole Shopify store — products, collections, pages and checkout — in one click. No agency, no spreadsheets, no developer."
- Benefit 1 — **One click, whole store**: "Products, collections, pages, menus and checkout text are translated together. Pick your languages, press Translate, done."
- Benefit 2 — **Found on every Google**: "Each language gets its own URL, hreflang tags and translated meta, so shoppers in Berlin or Madrid find you in their own search."
- Benefit 3 — **Always in sync**: "Add a product or change a description and every language updates on its own. Rewrite any line by hand whenever you like."
- Pricing: Starter · $19/month · All 30 languages · Unlimited automatic updates · SEO-ready translated URLs · Manual edits for any line · "14-day free trial. No card needed to start."
- Form: title "Start your free trial", sub "We’ll email your install link in a minute.", button "Start translating", note "No spam. Unsubscribe in one click."
- Errors: name → "Please enter your name." · email empty → "Please enter your email." · email invalid → "Enter a valid email, like you@store.com."
- Success: "Thanks, {name} — you’re in!" / "Check {email} for your install link. Your store can speak 30 languages by Friday."

## 5. Form behaviour (detailed)

- Name valid ⇔ `value.trim().length > 0`.
- Email valid ⇔ trimmed value matches `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`.
- On submit: `preventDefault()`; validate both fields; show **all** errors at once; focus the first invalid field.
- Errors clear on `input` once the field becomes valid (no nagging while typing a fresh field before first submit).
- On success: push R5 exactly once → hide form → show success panel (`role="status"`, `tabindex="-1"`, focused). User input is inserted with `textContent` (never `innerHTML`).
- No network request; no storage. Without JS the form does nothing harmful (`action` absent → same page).

## 6. SEO / social (R6 + extras)

- `<html lang="en">`, `<title>Versalo — Sell in 30 languages by Friday | Shopify translation</title>` (≤ 60 chars target — final wording checked by the SEO plugin).
- `meta description` ~150 chars; OG title/description mirror them; `og:image` = `https://akystuk.github.io/versalo/og.png` (1200×630, with `og:image:width/height/alt`); `og:url` = canonical; `og:type=website`; `og:site_name`; `twitter:card=summary_large_image`.
- `<link rel="canonical" href="https://akystuk.github.io/versalo/">`.
- Extras: `theme-color`, SVG favicon, `robots.txt` + `sitemap.xml`, JSON-LD `SoftwareApplication` with an `Offer` (19 USD / month).
- OG image is rendered from `scripts/og.html` with headless Chrome (`scripts/make-og.mjs`) and committed as `site/og.png`.

## 7. Out of scope

Real backend / lead storage, analytics scripts (GTM itself is **not** loaded — only the `dataLayer` array), i18n of the landing itself, cookie banner, other pricing tiers.
