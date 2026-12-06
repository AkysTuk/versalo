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
