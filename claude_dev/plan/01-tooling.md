# Phase 01 — Tooling

### Task 1: Dev tooling, fonts, smoke test

**Files:**
- Create: `package.json`, `playwright.config.mjs`, `scripts/copy-fonts.mjs`, `site/index.html` (placeholder shell), `tests/landing.spec.mjs`

**Interfaces:**
- Produces: `npm test` (Playwright, projects `desktop` 1280×800 and `mobile` 390×844), `npm run serve` (http-server on 127.0.0.1:4173), `npm run fonts`, fonts at `site/fonts/space-grotesk-700.woff2`, `site/fonts/inter-var.woff2`.

- [ ] **Step 1: package.json**

```json
{
  "name": "versalo-landing",
  "private": true,
  "type": "module",
  "scripts": {
    "serve": "http-server site -a 127.0.0.1 -p 4173 -c-1 --silent",
    "test": "playwright test",
    "fonts": "node scripts/copy-fonts.mjs",
    "og": "node scripts/make-og.mjs",
    "lh": "lighthouse http://127.0.0.1:4173/ --quiet --chrome-flags=\"--headless=new\" --only-categories=performance,accessibility,best-practices,seo --output=json --output=html --output-path=.lighthouse/mobile"
  }
}
```

Install: `npm i -D @playwright/test http-server @fontsource/space-grotesk @fontsource-variable/inter && npx playwright install chromium`

- [ ] **Step 2: playwright.config.mjs**

```js
import { defineConfig } from '@playwright/test';

const LOCAL = 'http://127.0.0.1:4173/';
const BASE_URL = process.env.BASE_URL || LOCAL; // BASE_URL=https://akystuk.github.io/versalo/ → test the live site

export default defineConfig({
  testDir: 'tests',
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: BASE_URL },
  webServer: process.env.BASE_URL ? undefined : {
    command: 'npm run serve',
    url: LOCAL,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'desktop', use: { browserName: 'chromium', viewport: { width: 1280, height: 800 } } },
    { name: 'mobile', use: { browserName: 'chromium', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});
```

- [ ] **Step 3: scripts/copy-fonts.mjs**

```js
import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('site/fonts', { recursive: true });
copyFileSync('node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2', 'site/fonts/space-grotesk-700.woff2');
copyFileSync('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', 'site/fonts/inter-var.woff2');
console.log('fonts copied');
```

Run: `npm run fonts` → `fonts copied`; `ls site/fonts` shows both files.

- [ ] **Step 4: smoke test** — `tests/landing.spec.mjs` starts with:

```js
import { test, expect } from '@playwright/test';

test('page loads with 200', async ({ page }) => {
  const res = await page.goto('./');
  expect(res.status()).toBe(200);
});
```

Placeholder `site/index.html`: `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Versalo</title></head><body></body></html>`

Run: `npm test` → 2 passed (desktop + mobile).

- [ ] **Step 5: Commit** `feat(01-tooling): dev tooling, self-hosted fonts, smoke test`
