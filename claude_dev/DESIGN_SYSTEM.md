# DESIGN_SYSTEM.md — Visual language (direction A · Clean Signal)

> Source of truth: `claude_dev/design/approved-direction-A.dc.html` (inline-styled prototype).
> The production page turns its inline styles into CSS custom properties + a few classes.

## 1. Mood

Clean, confident SaaS on white. One strong blue, one yellow highlight, one dark band for
rhythm. Product-shaped mini visuals instead of illustrations. No gradient washes, no emoji,
no stock imagery — everything is HTML/CSS/inline SVG.

## 2. Color tokens (`:root`)

| token | hex | usage |
| --- | --- | --- |
| `--bg` | #FFFFFF | page background |
| `--surface` | #F4F6FA | cards, hero product frame, languages band, form |
| `--surface-blue` | #EEF1FF | pill background |
| `--placeholder` | #E4E9F7 | product image area, progress track |
| `--ink` | #0B1220 | text, dark band, dark buttons |
| `--muted` | #4A5568 | secondary text (7.4:1 on white) |
| `--line` | #E4E8EF | hairlines, chip borders |
| `--input-line` | #CBD2DE | input borders |
| `--blue` | #2348F5 | primary accent, CTAs, pricing card (white text 6.2:1) |
| `--blue-hover` | #1532C4 | hover / active |
| `--yellow` | #FFD43B | marker highlight, chips on blue, Friday label |
| `--band-line` | #2A3550 | borders in the dark band |
| `--band-muted` | #B7C0D1 | secondary text on dark band |
| `--band-label` | #9FB0FF | day labels on dark band |
| `--on-blue-muted` | #E6EBFF | secondary text on blue |
| `--error` | #B42318 | error text (6.0:1), error border |
| `--success` | #1F7A4D | success icon/text |
| `--serp-link` | #1A0DAB | Google-snippet mini visual only |

## 3. Typography

| role | font | details |
| --- | --- | --- |
| Display (h1, h2, price) | **Space Grotesk 700**, latin subset woff2 **inlined as a data-URI** in the `<style>` (13 KB) so it is present on the first frame | h1 `clamp(42px, 6.4vw, 78px)`, lh 1.0, tracking −0.035em; h2 `clamp(28px, 4vw, 44px)`, tracking −0.02em; price 72px |
| UI / body | **Inter variable** (wght 400–600), self-hosted latin subset woff2, preloaded, `font-display: optional` + metric-matched Arial fallback | body 16px/1.6; lead 19px/1.55; small 13–14px |
| Non-Latin chips | system fonts (no web font) | 日本語, العربية etc. fall back to OS fonts |

Fallback stacks with `size-adjust`-free system fallbacks: `"Space Grotesk", system-ui, sans-serif` /
`Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.

## 4. Spacing, radii, elevation

- Container: `max-width: 1120px; padding-inline: 24px` (16px at ≤ 420px).
- Section padding: 96px desktop / 64px mobile (`clamp(64px, 10vw, 96px)`).
- Radii: pill 999px · button 12px · input 10px · card 20px · big card 24px · chip-in-card 8px.
- Shadow (only on the floating product card & chips): `0 12px 32px rgba(11,18,32,.08)`.

## 5. Components

- **Button primary**: blue bg, white 600 text, 16px/24px padding, radius 12, min-height 48px; hover `--blue-hover`; visible focus ring `outline: 3px solid var(--yellow); outline-offset: 2px`.
- **Button dark** (header): ink bg, white text.
- **Pill**: blue text on `--surface-blue`, inner "New" badge blue/white.
- **Language tab** (hero card): `<button role="tab" aria-selected>`; selected = blue/white, others white/ink; min-height 40px.
- **Bento card**: `--surface`, radius 20, padding 28, white inner "mini visual" box radius 14.
- **Day card** (dark band): 1px `--band-line` border; FRI card filled blue with yellow label.
- **Language chip**: white, 1px `--line`, pill radius, 8/14 padding.
- **Pricing card**: blue, white text, yellow check icons (inline SVG), yellow "Everything included" badge.
- **Field**: label 14/600 above input; input 16px (prevents iOS zoom), padding 14/16, radius 10, border `--input-line`; invalid → 2px `--error` border + error text 14px `--error` below.
- **Success panel**: white inside the form card, success check icon, Space Grotesk 24px title.

## 6. Responsive rules

- Everything is flex-wrap / auto-fit grid; nothing has a fixed width larger than 320px.
- At 390px: hero stacks (text, then product card), timeline becomes 1–2 columns, bento cards stack, pricing card above form.
- Floating chips stay inside the hero card's box (positioned within its padding) so they never cause overflow.
- `html, body { overflow-x: clip }` is **not** used to hide bugs — the layout must not overflow on its own (tested).
