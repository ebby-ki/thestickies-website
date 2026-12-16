import { test, expect } from '@playwright/test';

test('design: H1 verwendet Oswald-Font', async ({ page }) => {
  await page.goto('/');
  const h1 = page.locator('h1').first();
  const fontFamily = await h1.evaluate(el =>
    getComputedStyle(el).fontFamily
  );
  expect(fontFamily).toContain('Oswald');
});

test('design: CSS-Variable --color-red ist definiert', async ({ page }) => {
  await page.goto('/');
  const color = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--color-red').trim()
  );
  expect(color.toLowerCase()).toBe('#d9452b');
});

test('design: Body-Font ist Source Serif 4', async ({ page }) => {
  await page.goto('/');
  const fontFamily = await page.evaluate(() =>
    getComputedStyle(document.body).fontFamily
  );
  expect(fontFamily).toContain('Source Serif 4');
});
