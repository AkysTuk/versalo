import { test, expect } from '@playwright/test';

test('page loads with 200', async ({ page }) => {
  const res = await page.goto('./');
  expect(res.status()).toBe(200);
});
