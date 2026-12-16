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

test('nav: alle 4 Haupt-Links vorhanden', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Hauptnavigation' });
  await expect(nav.getByRole('link', { name: 'Musik' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Fotos' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Die Band' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Kontakt' })).toBeVisible();
});

test('nav: Mobile Hamburger öffnet Menü', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.locator('[aria-label="Menü öffnen"]').click();
  const mobileMenu = page.locator('#nav-mobile');
  await expect(mobileMenu.getByRole('link', { name: 'Musik' })).toBeVisible();
});

test('footer: enthält Sticky Fingers', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('footer')).toContainText('Sticky Fingers');
});

test('home: Hero enthält Bandname Sticky Fingers', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Sticky Fingers');
});

test('home: Galerie-Vorschau zeigt genau 6 Fotos', async ({ page }) => {
  await page.goto('/');
  const previewImgs = page.locator('[data-section="gallery-preview"] img');
  await expect(previewImgs).toHaveCount(6);
});

test('home: Geschichte-Intro enthält Fiawabrunn', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toContainText('Fiawabrunn');
});

test('musik: alle 6 Albumtitel vorhanden', async ({ page }) => {
  await page.goto('/musik');
  for (const title of [
    'For Friends Only', '...but we like it', 'Fiawabrunnerisch',
    'BAJO 2 4 U', 'Asphalt#2', 'Gerberei Live'
  ]) {
    await expect(page.getByText(title).first()).toBeVisible();
  }
});

test('musik: alle audio-Elemente haben preload=none', async ({ page }) => {
  await page.goto('/musik');
  const audioElements = page.locator('audio');
  const count = await audioElements.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    await expect(audioElements.nth(i)).toHaveAttribute('preload', 'none');
  }
});

test('fotos: genau 53 Galerie-Bilder vorhanden', async ({ page }) => {
  await page.goto('/fotos');
  const items = page.locator('[data-lg-src]');
  await expect(items).toHaveCount(53);
});

test('fotos: alle Galerie-Bilder haben loading=lazy', async ({ page }) => {
  await page.goto('/fotos');
  const imgs = page.locator('.gallery-item img');
  const count = await imgs.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    await expect(imgs.nth(i)).toHaveAttribute('loading', 'lazy');
  }
});

test('die-band: Bandgeschichte enthält Iron Maiden', async ({ page }) => {
  await page.goto('/die-band');
  await expect(page.locator('body')).toContainText('Iron Maiden');
});

test('die-band: Mitgliederliste enthält Ebbrecht', async ({ page }) => {
  await page.goto('/die-band');
  await expect(page.locator('body')).toContainText('Ebbrecht');
});

test('kontakt: Formular-Felder vorhanden', async ({ page }) => {
  await page.goto('/kontakt');
  await expect(page.locator('input[name="name"]')).toBeVisible();
  await expect(page.locator('input[name="email"]')).toBeVisible();
  await expect(page.locator('textarea[name="message"]')).toBeVisible();
});

test('kontakt: Honeypot-Feld vorhanden', async ({ page }) => {
  await page.goto('/kontakt');
  const honeypot = page.locator('input[name="bot-field"]');
  await expect(honeypot).toHaveCount(1);
});

test('kontakt: Impressum enthält Pflichtangaben', async ({ page }) => {
  await page.goto('/kontakt');
  await expect(page.locator('body')).toContainText('Joe Lichtmannegger');
  await expect(page.locator('body')).toContainText('6391 Fieberbrunn');
});

test('kontakt: Datenschutz nennt Netlify und dsb.gv.at', async ({ page }) => {
  await page.goto('/kontakt');
  await expect(page.locator('body')).toContainText('Netlify');
  await expect(page.locator('body')).toContainText('dsb.gv.at');
});
