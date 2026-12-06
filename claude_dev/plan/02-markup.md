# Phase 02 — Markup & styles

### Task 2: Full static page

**Files:**
- Modify: `site/index.html` (replace placeholder)
- Test: `tests/landing.spec.mjs`

**Interfaces:**
- Produces (DOM contract used by phase 03 and tests):
  - `h1` — headline; `#week`, `#benefits` (3 × `article`), `#languages` (30 × `li`), `#pricing .price-card`
  - Hero tabs: `.lang-tabs [role=tab][data-lang=EN|DE|FR|JA]`, product fields `[data-field=url|title|price|desc|cta]`
  - Form: `form#signup-form[novalidate]`, `#name` + `#name-error.field__error[hidden]`, `#email` + `#email-error.field__error[hidden]`, `button[type=submit]`
  - Success: `#signup-success[hidden][role=status][tabindex=-1]` with `[data-success=name]`, `[data-success=email]`
  - `<head>`: `window.dataLayer = window.dataLayer || [];` inline script; `<script src="app.js" defer>`

- [ ] **Step 1: Write failing tests** (append to `tests/landing.spec.mjs`)

```js
const HEADLINE = 'Sell in 30 languages by Friday';
const CANONICAL = 'https://akystuk.github.io/versalo/';

test.describe('content', () => {
  test('exact headline, single h1', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.locator('h1').evaluate((el) => el.textContent)).toBe(HEADLINE);
  });

  test('three benefit blocks', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('#benefits article')).toHaveCount(3);
  });

  test('starter pricing card at $19/month', async ({ page }) => {
    await page.goto('./');
    const card = page.locator('#pricing .price-card');
    await expect(card).toContainText('Starter');
    await expect(card).toContainText('$19/month');
  });

  test('signup form with name and email fields', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByLabel('Name')).toBeVisible();
    await expect(page.getByLabel('Email')).toBeVisible();
  });
});

test.describe('meta', () => {
  test('title, description, OG, canonical', async ({ page }) => {
    await page.goto('./');
    const attr = (sel, a) => page.locator(sel).getAttribute(a);
    expect((await page.title()).length).toBeGreaterThan(10);
    const desc = await attr('meta[name="description"]', 'content');
    expect(desc.length).toBeGreaterThanOrEqual(70);
    expect(desc.length).toBeLessThanOrEqual(160);
    expect(await attr('meta[property="og:title"]', 'content')).toBeTruthy();
    expect(await attr('meta[property="og:description"]', 'content')).toBeTruthy();
    expect(await attr('meta[property="og:image"]', 'content')).toBe(CANONICAL + 'og.png');
    expect(await attr('meta[property="og:url"]', 'content')).toBe(CANONICAL);
    expect(await attr('link[rel="canonical"]', 'href')).toBe(CANONICAL);
  });
});

test('no horizontal scroll', async ({ page }) => {
  await page.goto('./');
  const { sw, vw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, vw: window.innerWidth }));
  expect(sw).toBeLessThanOrEqual(vw);
});
```

- [ ] **Step 2: Run** `npm test` → content/meta/overflow tests FAIL (placeholder page).

- [ ] **Step 3: Implement `site/index.html`** — translate `claude_dev/design/approved-direction-A.dc.html` section by section into semantic HTML + one inline `<style>` using the tokens/classes from `DESIGN_SYSTEM.md`, copy from `PROJECT.md` §4, DOM contract above. Head:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Versalo — Sell in 30 languages by Friday | Shopify translation</title>
  <meta name="description" content="Versalo translates your whole Shopify store into 30 languages in one click: products, pages and checkout, SEO-ready. Starter plan $19/month.">
  <link rel="canonical" href="https://akystuk.github.io/versalo/">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Versalo">
  <meta property="og:url" content="https://akystuk.github.io/versalo/">
  <meta property="og:title" content="Sell in 30 languages by Friday — Versalo">
  <meta property="og:description" content="Translate your whole Shopify store into 30 languages in one click. SEO-ready, always in sync. $19/month.">
  <meta property="og:image" content="https://akystuk.github.io/versalo/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Versalo — Sell in 30 languages by Friday">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#2348F5">
  <link rel="preload" href="fonts/space-grotesk-700.woff2" as="font" type="font/woff2" crossorigin>
  <script>window.dataLayer = window.dataLayer || [];</script>
  <script src="app.js" defer></script>
  <style>/* @font-face ×2, :root tokens, reset, components — see DESIGN_SYSTEM.md */</style>
</head>
```

Headline markup (textContent stays exact): `<h1 id="hero-title">Sell in <mark>30 languages</mark> by Friday</h1>`
Price markup (textContent `$19/month`): `<p class="price"><span class="price__amount">$19</span><span class="price__period">/month</span></p>`
Field markup: `<label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" aria-describedby="email-error"><p id="email-error" class="field__error" hidden></p>`

- [ ] **Step 4: Run** `npm test` → all phase-02 tests PASS on both projects.

- [ ] **Step 5: Visual check** at 390 and 1280 (Playwright screenshot to scratchpad) against the design reference.

- [ ] **Step 6: Commit** `feat(02-markup): static landing markup and styles`
