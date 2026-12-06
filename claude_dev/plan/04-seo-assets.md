# Phase 04 — SEO & social assets

### Task 4: OG image, favicon, robots, sitemap, JSON-LD

**Files:**
- Create: `scripts/og.html`, `scripts/make-og.mjs`, `site/og.png` (generated), `site/favicon.svg`, `site/robots.txt`, `site/sitemap.xml`
- Modify: `site/index.html` (`<link rel="icon">`, JSON-LD)
- Test: `tests/landing.spec.mjs`

- [ ] **Step 1: Failing tests**

```js
test.describe('seo assets', () => {
  test('og.png is a 1200x630 PNG', async ({ request }) => {
    const res = await request.get('og.png');
    expect(res.status()).toBe(200);
    const buf = await res.body();
    expect(buf.subarray(1, 4).toString()).toBe('PNG');
    expect(buf.readUInt32BE(16)).toBe(1200);
    expect(buf.readUInt32BE(20)).toBe(630);
  });

  test('robots, sitemap, favicon served', async ({ request }) => {
    for (const p of ['robots.txt', 'sitemap.xml', 'favicon.svg']) {
      expect((await request.get(p)).status(), p).toBe(200);
    }
  });

  test('JSON-LD offer is Starter $19', async ({ page }) => {
    await page.goto('./');
    const data = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect(data['@type']).toBe('SoftwareApplication');
    expect(data.offers.price).toBe('19');
    expect(data.offers.priceCurrency).toBe('USD');
  });
});
```

- [ ] **Step 2: Run** → FAIL.

- [ ] **Step 3: Implement**

`scripts/make-og.mjs`:

```js
import { chromium } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(resolve('scripts/og.html')).href);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'site/og.png', type: 'png' });
await browser.close();
console.log('site/og.png written');
```

`scripts/og.html`: 1200×630 white canvas; logo top-left; headline "Sell in 30 languages by Friday" in Space Grotesk 700 ~84px with yellow marker on "30 languages"; right side a mini product card with DE/FR/JA lines; bottom strip "Shopify app · $19/month". Fonts via `../site/fonts/*.woff2`.

`site/favicon.svg`: the logo mark (blue rounded square + white V).

`site/robots.txt`:
```
User-agent: *
Allow: /

Sitemap: https://akystuk.github.io/versalo/sitemap.xml
```

`site/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://akystuk.github.io/versalo/</loc><lastmod>2026-12-06</lastmod></url>
</urlset>
```

JSON-LD in `<head>`:
```html
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Versalo","applicationCategory":"BusinessApplication","operatingSystem":"Web, Shopify","description":"Translate your whole Shopify store into 30 languages in one click.","url":"https://akystuk.github.io/versalo/","offers":{"@type":"Offer","name":"Starter","price":"19","priceCurrency":"USD","priceSpecification":{"@type":"UnitPriceSpecification","price":"19","priceCurrency":"USD","unitText":"MONTH"}}}
</script>
```

Run `npm run og`, view `site/og.png`.

- [ ] **Step 4: Run** `npm test` → PASS.

- [ ] **Step 5: SEO plugin** — run `seo-audit:technical-seo-code-audit` on the repo; fix any High/Medium findings that apply to a single landing; record skipped ones in `notes/04-notes.md`.

- [ ] **Step 6: Commit** `feat(04-seo-assets): og image, favicon, robots, sitemap, structured data`
