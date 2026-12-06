import { test, expect } from '@playwright/test';

test('page loads with 200', async ({ page }) => {
  const res = await page.goto('./');
  expect(res.status()).toBe(200);
});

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

  test('pricing card visible text (innerText) reads "Starter" and "$19/month"', async ({ page }) => {
    await page.goto('./');
    const visible = await page.locator('#pricing .price-card').evaluate((el) => el.innerText);
    expect(visible).toContain('Starter'); // case-sensitive: no text-transform
    expect(visible).toContain('$19/month'); // no line break between amount and period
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

const leads = (page) => page.evaluate(() => (window.dataLayer || []).filter((e) => e && e.event === 'generate_lead'));

test.describe('signup form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('./');
    await page.evaluate(() => { window.__noReload = true; });
  });

  test('empty submit shows both errors next to fields', async ({ page }) => {
    await page.getByRole('button', { name: 'Start translating' }).click();
    for (const id of ['name', 'email']) {
      const err = page.locator(`#${id} + .field__error`);
      await expect(err).toBeVisible();
      await expect(err).not.toBeEmpty();
      await expect(page.locator(`#${id}`)).toHaveAttribute('aria-invalid', 'true');
    }
    await expect(page.locator('#name')).toBeFocused();
    expect(await leads(page)).toHaveLength(0);
    await expect(page.locator('#signup-success')).toBeHidden();
  });

  test('invalid email shows only email error', async ({ page }) => {
    await page.getByLabel('Name').fill('Maria');
    await page.getByLabel('Email').fill('maria@shop');
    await page.getByRole('button', { name: 'Start translating' }).click();
    await expect(page.locator('#name + .field__error')).toBeHidden();
    await expect(page.locator('#email + .field__error')).toHaveText('Enter a valid email, like you@store.com.');
    expect(await leads(page)).toHaveLength(0);
  });

  test('whitespace-only name is rejected', async ({ page }) => {
    await page.getByLabel('Name').fill('   ');
    await page.getByLabel('Email').fill('maria@store.com');
    await page.getByRole('button', { name: 'Start translating' }).click();
    await expect(page.locator('#name + .field__error')).toHaveText('Please enter your name.');
  });

  test('error clears once the field is fixed', async ({ page }) => {
    await page.getByRole('button', { name: 'Start translating' }).click();
    await page.getByLabel('Name').fill('Maria');
    await expect(page.locator('#name + .field__error')).toBeHidden();
    await expect(page.locator('#name')).not.toHaveAttribute('aria-invalid', 'true');
  });

  test('valid submit: success, single dataLayer event, no reload', async ({ page }) => {
    await page.getByLabel('Name').fill('Maria');
    await page.getByLabel('Email').fill('maria@store.com');
    await page.getByRole('button', { name: 'Start translating' }).click();
    const success = page.locator('#signup-success');
    await expect(success).toBeVisible();
    await expect(success).toContainText('Maria');
    await expect(success).toContainText('maria@store.com');
    await expect(page.locator('#signup-form')).toBeHidden();
    expect(await leads(page)).toEqual([{ event: 'generate_lead', plan: 'starter' }]);
    expect(await page.evaluate(() => window.__noReload)).toBe(true);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(sw).toBeLessThanOrEqual(page.viewportSize().width);
  });

  test('user input is rendered as text, not HTML', async ({ page }) => {
    await page.getByLabel('Name').fill('<img src=x onerror=window.__xss=1>');
    await page.getByLabel('Email').fill('a@b.co');
    await page.getByRole('button', { name: 'Start translating' }).click();
    await expect(page.locator('#signup-success img')).toHaveCount(0);
    expect(await page.evaluate(() => window.__xss)).toBeUndefined();
  });

  test('error state has no horizontal scroll', async ({ page }) => {
    await page.getByLabel('Email').fill('not-an-email');
    await page.getByRole('button', { name: 'Start translating' }).click();
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(sw).toBeLessThanOrEqual(page.viewportSize().width);
  });
});

test('app.js contains the exact dataLayer call', async ({ request }) => {
  const src = await (await request.get('app.js')).text();
  expect(src).toContain('window.dataLayer.push({event: "generate_lead", plan: "starter"})');
});

test('hero language tabs switch the product card', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('tab', { name: 'JA' }).click();
  await expect(page.getByRole('tab', { name: 'JA' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tab', { name: 'DE' })).toHaveAttribute('aria-selected', 'false');
  await expect(page.locator('[data-field="title"]')).toHaveText('オーガニックコットンのトートバッグ');
});

test('no console errors', async ({ page }) => {
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('./');
  await page.getByRole('button', { name: 'Start translating' }).click();
  expect(errors).toEqual([]);
});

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

for (const width of [360, 390, 412, 430]) {
  test(`no layout shift when web fonts arrive late (cold cache) at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 823 });
    await page.route('**/fonts/*.woff2', async (route) => {
      await new Promise((r) => setTimeout(r, 1500));
      await route.continue();
    });
    await page.addInitScript(() => {
      window.__cls = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) window.__cls += e.value; // count all, like Lighthouse (emulation flags hadRecentInput)
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto('./');
    await page.waitForTimeout(2500);
    expect(await page.evaluate(() => window.__cls)).toBeLessThan(0.02);
  });
}

test('no layout shift on a throttled first load (Lighthouse Moto G emulation, slow 4G)', async ({ browser, browserName, baseURL }) => {
  test.skip(browserName !== 'chromium', 'CDP throttling is Chromium-only');
  const context = await browser.newContext({ baseURL, viewport: { width: 412, height: 823 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1.75 });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
  await page.addInitScript(() => {
    window.__cls = 0;
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) window.__cls += e.value; // count all, like Lighthouse (emulation flags hadRecentInput)
    }).observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto('./');
  await page.waitForTimeout(3000);
  const cls = await page.evaluate(() => window.__cls);
  await context.close();
  expect(cls).toBeLessThan(0.02);
});
