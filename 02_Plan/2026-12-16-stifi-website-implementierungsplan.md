# Sticky Fingers Website – Implementierungsplan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Statische Sticky-Fingers-Website mit 5 Seiten (Home, Musik, Fotos, Die Band, Kontakt), Plyr.js-Audioplayer für 6 Alben, 54-Foto-Lightbox-Galerie und Netlify-Forms-Kontaktformular — deployed auf thestickies.at.

**Architecture:** Astro.js 5 im Unterordner `site/`; geteiltes Layout mit Nav + Footer; Tailwind CSS für Utilities; alle externen Ressourcen lokal (Fonts, Plyr.js, lightgallery.js); Album-/Mitgliederdaten als TypeScript-Objekte in `src/data/`; Netlify Forms für Kontakt (kein Backend); Build in GitHub verbunden, Deploy auf Netlify.

**Tech Stack:** Astro.js 5.x (static), Tailwind CSS 4.x, Plyr.js 3.7.x, lightgallery.js 2.7.x, Playwright (Tests), netlify.toml

**Spec:** `02_Plan/2026-12-16-stifi-website-design.md`

## Global Constraints

- Bandname ausschließlich „Sticky Fingers" — nie „The Stickies" in Copy oder Code
- Statischer Build: `output: 'static'` in `astro.config.mjs`, kein SSR
- Fonts: `@font-face` mit lokalen woff2-Dateien, null CDN-Font-Aufrufe
- Farben (aus Spec): `#111111` (Nacht-Schwarz), `#F5F0E8` (Warm Off-White), `#D9452B` (Band-Rot), `#FAFAF8` (Warm Weiß), `#1A1A1A` (Dunkelgrau)
- Fonts (aus Spec): Oswald (Headings, bold/uppercase), Source Serif 4 (Body), Special Elite (Akzente/Zitate/Jahreszahlen)
- Kontakt (verbatim): Joe Lichtmannegger · Lindauweg 16a · 6391 Fieberbrunn · +43 699 102 36 204 · liachtei@gmail.com
- Quelldaten `C:\KI-Umgebung\source\Source_StickyFingers`: read-only, nie ändern
- Keine Tracking-Cookies; Cloudflare-Analytics-Token nach Go-Live (HTML-Kommentar als Platzhalter)
- Datenschutz-Beschwerdestelle: dsb.gv.at (Austrian DSB)

## Review Focus

1. **Mobile Nav (< 768 px)** — Hamburger öffnet/schließt, kein horizontales Scrollen → Playwright-Test mit mobilem Viewport in Task 4
2. **Audio preload auf iOS Safari** — `preload="none"` auf allen `<audio>` verhindert Hintergrund-Download → in Task 6 testen, dass jedes `<audio>` `preload="none"` hat
3. **Gallery Lazy Loading** — 54 Bilder ohne `loading="lazy"` → langsamer First Paint → in Task 7 testen, dass jedes Galerie-`<img>` `loading="lazy"` hat
4. **Netlify Forms Honeypot** — fehlendes `netlify-honeypot`-Attribut ermöglicht Spam → in Task 9 testen, dass ein verstecktes `bot-field`-Input vorhanden ist
5. **DSG-Pflicht Datenschutz** — fehlende Netlify-Erwähnung verletzt §13 DSG → in Task 9 testen, dass „Netlify" und „dsb.gv.at" im Seitentext erscheinen

---

## Dateistruktur

```
site/                              ← Astro-Projekt-Wurzel
├── public/
│   ├── fonts/                     ← lokal gespeicherte woff2-Dateien
│   │   ├── oswald-bold.woff2
│   │   ├── source-serif-4-regular.woff2
│   │   ├── source-serif-4-italic.woff2
│   │   └── special-elite-regular.woff2
│   ├── images/
│   │   ├── logo-red.jpg           ← Original-Logo (rot), kopiert aus Source
│   │   ├── logo-white.png         ← Weißes Logo für Nav (dunkler Hintergrund)
│   │   ├── hero-band.jpg          ← bestes Bandfoto für Hero-Sektion
│   │   └── gallery/               ← 54 kuratierte Fotos von thestickies.at
│   │       ├── 101thestickies_*.jpg
│   │       └── ...                ← Nummern 101–118, 201–210, 301–314, 401–410
│   └── audio/                     ← MP3-Dateien, benannt nach Track
│       ├── for-friends-only/
│       ├── but-we-like-it/
│       ├── fiawabrunnerisch/
│       ├── bajo-2-4-u/
│       ├── asphalt2-live/
│       └── gerberei-live/
├── src/
│   ├── components/
│   │   ├── Nav.astro              ← Sticky Nav, Hamburger-Menü
│   │   ├── Footer.astro           ← Logo, Copyright, Kontakt-Link
│   │   ├── Hero.astro             ← Vollbild-Hero mit Overlay
│   │   ├── AudioAlbum.astro       ← Album-Block mit Track-Liste
│   │   ├── AudioTrack.astro       ← Einzeltrack mit Plyr.js
│   │   └── PhotoGallery.astro     ← lightgallery.js Galerie-Block
│   ├── data/
│   │   ├── albums.ts              ← Album/Track-Metadaten (typisiert)
│   │   └── members.ts             ← Mitgliederliste (typisiert)
│   ├── layouts/
│   │   └── Layout.astro           ← HTML-Shell, Meta-Tags, global.css Import
│   ├── pages/
│   │   ├── index.astro
│   │   ├── musik.astro
│   │   ├── fotos.astro
│   │   ├── die-band.astro
│   │   └── kontakt.astro
│   └── styles/
│       └── global.css             ← @font-face, CSS-Variablen, Base-Styles
├── tests/
│   └── pages.spec.ts              ← alle Playwright-Tests
├── astro.config.mjs
├── tailwind.config.mjs
├── playwright.config.ts
└── package.json

netlify.toml                       ← im Repo-Root (nicht in site/)
```

---

### Task 1: Astro-Projekt Scaffolding

**Files:**
- Create: `site/` (Astro-Projekt via npm create astro)
- Create: `netlify.toml` (Repo-Root)
- Create: `site/playwright.config.ts`

**Interfaces:**
- Produces: lauffähiges Astro-Projekt unter `site/`, `npm run build` erzeugt `site/dist/`, Playwright zeigt auf Port 4321

- [ ] **Step 1: Astro-Projekt initialisieren**

```bash
npm create astro@latest site -- --template minimal --no-git --typescript strict --install
```

Antworten falls interaktiv: Template `minimal`, TypeScript `strict`, keine Git-Init, Dependencies installieren.

- [ ] **Step 2: Tailwind CSS integrieren**

```bash
cd site && npx astro add tailwind --yes
```

- [ ] **Step 3: astro.config.mjs konfigurieren**

`site/astro.config.mjs` — `output: 'static'` und `site: 'https://www.thestickies.at'` eintragen.

- [ ] **Step 4: netlify.toml im Repo-Root anlegen**

```toml
[build]
  command = "npm --prefix site install && npm --prefix site run build"
  publish = "site/dist"
```

Datei liegt in `C:\KI-Umgebung\work\StickyFingers\StiFi-Website\netlify.toml`.

- [ ] **Step 5: Leere Ordnerstruktur anlegen**

`site/src/components/`, `site/src/data/`, `site/src/layouts/`, `site/src/styles/`, `site/public/fonts/`, `site/public/images/gallery/`, `site/public/audio/` — je mit `.gitkeep`.

- [ ] **Step 6: Playwright konfigurieren**

`site/playwright.config.ts` — `webServer: { command: 'npm run preview', url: 'http://localhost:4321' }`, `testDir: './tests'`. Playwright installieren: `npm install -D @playwright/test && npx playwright install chromium`.

- [ ] **Step 7: Build prüfen**

```bash
cd site && npm run build
```

Erwartet: `site/dist/` wird erzeugt, keine Fehler, `index.html` in `dist/`.

- [ ] **Step 8: Commit**

```bash
git add site/ netlify.toml
git commit -m "feat: Astro.js-Projekt initialisiert (minimal, static, Tailwind, Playwright)"
```

---

### Task 2: Asset-Vorbereitung

**Files:**
- Create: `site/public/fonts/*.woff2` (4 Font-Dateien)
- Create: `site/public/images/logo-red.jpg`, `logo-white.png`, `hero-band.jpg`
- Create: `site/public/images/gallery/*.jpg` (54 Fotos)
- Create: `site/public/audio/<album>/<track>.mp3` (21 Tracks)
- Create: `tmp/download-gallery.py`, `tmp/copy-audio.py` (Hilfsskripte)

**Interfaces:**
- Produces: alle statischen Assets in `site/public/`, erreichbar via `/fonts/`, `/images/`, `/audio/`

- [ ] **Step 1: Google Fonts woff2-Dateien herunterladen**

Via Google Fonts CSS2-API die Subset-URLs für Latin/Latin-Ext ermitteln und mit `curl` herunterladen:
- Oswald Bold 700 → `site/public/fonts/oswald-bold.woff2`
- Source Serif 4 Regular 400 → `site/public/fonts/source-serif-4-regular.woff2`
- Source Serif 4 Italic 400italic → `site/public/fonts/source-serif-4-italic.woff2`
- Special Elite Regular 400 → `site/public/fonts/special-elite-regular.woff2`

API-Aufruf zum Ermitteln der URLs: `https://fonts.googleapis.com/css2?family=Oswald:wght@700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;1,8..60,400&family=Special+Elite&display=swap` — aus dem CSS die `src: url(...)` Zeilen extrahieren.

- [ ] **Step 2: Logo-Dateien kopieren**

```bash
cp "C:/KI-Umgebung/source/Source_StickyFingers/StiFi-Logo/logo_stickyfingers_rot-kopie-01.jpg" site/public/images/logo-red.jpg
cp "C:/KI-Umgebung/source/Source_StickyFingers/layouts/Campfire Responsive/variants/01-campfire-angepasst/assets/logo-white.png" site/public/images/logo-white.png
```

- [ ] **Step 3: Hero-Foto aus Gruppe 1xx auswählen**

Aus den Galerie-Fotos der Gruppe 1xx (Bandfotos, Querformat bevorzugt) das stärkste Bild für den Hero-Bereich bestimmen. Als `site/public/images/hero-band.jpg` speichern. Quelle: entweder aus dem heruntergeladenen Galerie-Ordner (Step 4) oder direkt von thestickies.at.

- [ ] **Step 4: 54 Galerie-Fotos herunterladen**

`tmp/download-gallery.py` schreiben (ausführen mit `python -I tmp/download-gallery.py`):

```python
# Script liegt in tmp/, lädt Fotos nach site/public/images/gallery/
# URL-Pattern: https://www.thestickies.at/media/images/<n>thestickies_<desc>-large.jpg
# Nummern aus Spec: 101-118, 201-210, 301-314, 401-410
# Exakte Dateinamen aus der Fotoanalyse der bestehenden Website verwenden
```

Exakte URL-Liste im Skript: die 54 Dateinamen, die in der Spec-Analyse von thestickies-fotos.html ermittelt wurden.

- [ ] **Step 5: Audio-Dateien umbenennen und kopieren**

`tmp/copy-audio.py` schreiben (ausführen mit `python -I tmp/copy-audio.py`):

```python
# Liest ID3-Tags aus C:/KI-Umgebung/source/Source_StickyFingers/Backup-Daten/content/media/files/*.mp3
# Matched TALB (Album) und TIT2 (Titel) auf bekannte Tracks aus der Spec-Tabelle
# Kopiert jede Datei nach site/public/audio/<album-id>/<track-slug>.mp3
```

Album-Mapping (aus Spec):
- ID3-Album `Sticky LP` → Ordner `for-friends-only/`
- ID3-Album `...but we like it` → Ordner `but-we-like-it/`
- ID3-Album `Fiawabrunnerisch` → Ordner `fiawabrunnerisch/`
- ID3-Album `2 4 U` → Ordner `bajo-2-4-u/`
- ID3-Album `Asphalt!#02` → Ordner `asphalt2-live/`
- ID3-Album `Gerberei live` → Ordner `gerberei-live/`

- [ ] **Step 6: Asset-Vollständigkeit prüfen**

```bash
# Fonts: 4 woff2-Dateien erwartet
ls site/public/fonts/*.woff2 | wc -l

# Galerie: 54 JPG-Dateien erwartet
ls site/public/images/gallery/*.jpg | wc -l

# Audio: 21 MP3-Dateien erwartet
find site/public/audio -name "*.mp3" | wc -l
```

Alle drei Zahlen müssen stimmen, bevor der Schritt abgeschlossen gilt.

- [ ] **Step 7: Commit**

```bash
git add site/public/
git commit -m "feat: statische Assets (Fonts, Logo, 54 Fotos, 21 Audio-Tracks)"
```

---

### Task 3: Designsystem

**Files:**
- Create: `site/src/styles/global.css`
- Modify: `site/tailwind.config.mjs`
- Create: `site/tests/pages.spec.ts` (erster Test)

**Interfaces:**
- Produces: CSS-Custom-Properties `--color-black`, `--color-offwhite`, `--color-red`, `--color-white`, `--color-dark`, `--font-heading`, `--font-body`, `--font-accent`; Tailwind-Klassen `bg-brand-black`, `bg-warm-offwhite`, `text-brand-red`, `font-heading`, `font-body`, `font-accent`

- [ ] **Step 1: Failing Test schreiben**

`site/tests/pages.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test('design: H1 verwendet Oswald-Font', async ({ page }) => {
  await page.goto('/');
  const h1 = page.locator('h1').first();
  const fontFamily = await h1.evaluate(el =>
    getComputedStyle(el).fontFamily
  );
  expect(fontFamily).toContain('Oswald');
});
```

- [ ] **Step 2: Test fehlschlagen lassen**

```bash
cd site && npm run build && npx playwright test tests/pages.spec.ts --reporter=line
```

Erwartet: FAIL (kein H1 auf Leerseite)

- [ ] **Step 3: global.css mit @font-face und CSS-Variablen implementieren**

`site/src/styles/global.css` — enthält:
- `@font-face` für alle 4 woff2-Dateien: `src: url('/fonts/<name>.woff2') format('woff2')`, `font-display: swap`
- `:root` mit Custom Properties: alle 5 Farb- und 3 Font-Variablen aus Global Constraints
- `body { font-family: var(--font-body); background: var(--color-offwhite); color: var(--color-dark); }`
- `h1, h2, h3 { font-family: var(--font-heading); font-weight: 700; text-transform: uppercase; }`

- [ ] **Step 4: tailwind.config.mjs erweitern**

`site/tailwind.config.mjs` — `theme.extend.colors`: `brand-black: '#111111'`, `brand-red: '#D9452B'`, `warm-offwhite: '#F5F0E8'`, `warm-white: '#FAFAF8'`; `theme.extend.fontFamily`: `heading: ['Oswald', 'sans-serif']`, `body: ['Source Serif 4', 'serif']`, `accent: ['Special Elite', 'cursive']`.

- [ ] **Step 5: Temporäre index.astro mit H1 anlegen**

`site/src/pages/index.astro` — minimale Seite mit `<h1>Sticky Fingers</h1>` und global.css Import zum Testen.

- [ ] **Step 6: Test bestehen lassen**

```bash
cd site && npm run build && npx playwright test tests/pages.spec.ts
```

Erwartet: PASS

- [ ] **Step 7: Commit**

```bash
git add site/src/styles/global.css site/tailwind.config.mjs site/tests/pages.spec.ts
git commit -m "feat: Designsystem – Farben, Fonts, CSS-Variablen, Tailwind-Tokens"
```

---

### Task 4: Layout + Nav + Footer

**Files:**
- Create: `site/src/layouts/Layout.astro`
- Create: `site/src/components/Nav.astro`
- Create: `site/src/components/Footer.astro`

**Interfaces:**
- Consumes: `global.css` und Tailwind-Tokens aus Task 3; `logo-white.png` aus Task 2
- Produces: `<Layout title="...">` Wrapper-Komponente; `<Nav />` und `<Footer />` als eigenständige Komponenten, importierbar in allen pages

- [ ] **Step 1: Failing Playwright-Tests hinzufügen**

`site/tests/pages.spec.ts` ergänzen:

```typescript
test('nav: alle 4 Haupt-Links vorhanden', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Musik' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Fotos' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Die Band' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Kontakt' })).toBeVisible();
});

test('nav: Mobile Hamburger öffnet Menü', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.locator('[aria-label="Menü öffnen"]').click();
  await expect(page.getByRole('link', { name: 'Musik' })).toBeVisible();
});

test('footer: enthält Sticky Fingers', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('footer')).toContainText('Sticky Fingers');
});
```

- [ ] **Step 2: Test fehlschlagen lassen**

```bash
cd site && npm run build && npx playwright test tests/pages.spec.ts
```

Erwartet: 3 neue Tests FAIL

- [ ] **Step 3: Layout.astro implementieren**

`site/src/layouts/Layout.astro` — Signatur: `Props: { title: string; description?: string }`. HTML-Shell mit `<html lang="de">`, `<meta charset="UTF-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, `<title>{title} | Sticky Fingers</title>`, `<link rel="stylesheet" href="/styles/global.css">` (alternativ Astro-Import), HTML-Kommentar `<!-- Cloudflare Web Analytics: Token nach Go-Live eintragen -->`, `<Nav />`, `<slot />`, `<Footer />`.

- [ ] **Step 4: Nav.astro implementieren**

`site/src/components/Nav.astro` — sticky (`position: sticky; top: 0; z-index: 50`), `background: var(--color-black)`. Logo-Bild `<img src="/images/logo-white.png" alt="Sticky Fingers">` links. Links rechts: `Musik` → `/musik`, `Fotos` → `/fotos`, `Die Band` → `/die-band`, `Kontakt` → `/kontakt`. Hamburger-Button für `< md` mit `aria-label="Menü öffnen"` / `aria-label="Menü schließen"`. Menü-Toggle via minimalem `<script>` (kein Framework).

- [ ] **Step 5: Footer.astro implementieren**

`site/src/components/Footer.astro` — `background: var(--color-black)`, `color: var(--color-white)`. Logo, `© Sticky Fingers`, Link auf `/kontakt`.

- [ ] **Step 6: Tests bestehen lassen**

```bash
cd site && npm run build && npx playwright test tests/pages.spec.ts
```

Erwartet: alle 3 neuen Tests PASS

- [ ] **Step 7: Commit**

```bash
git add site/src/layouts/ site/src/components/Nav.astro site/src/components/Footer.astro
git commit -m "feat: Layout, Nav (sticky, Mobile-Hamburger), Footer"
```

---

### Task 5: Home-Seite

**Files:**
- Create: `site/src/components/Hero.astro`
- Modify: `site/src/pages/index.astro` (überschreibt temporäre Version aus Task 3)

**Interfaces:**
- Consumes: `Layout.astro`, `hero-band.jpg`, Plyr.js (npm-Paket, in diesem Task installieren), 2 Tracks aus Task 2
- Produces: `/` Route mit Hero, Musik-Streifen (2 Tracks), Geschichte-Intro, Galerie-Vorschau (6 Fotos)

- [ ] **Step 1: Plyr.js installieren**

```bash
cd site && npm install plyr
```

- [ ] **Step 2: Failing Tests hinzufügen**

```typescript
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
```

- [ ] **Step 3: Hero.astro implementieren**

`site/src/components/Hero.astro` — Signatur: `Props: { image: string; title: string; subtitle: string }`. Vollbild-Sektion (`min-height: 100vh`), Hintergrundbild via CSS `background-image` oder `<img>` mit absolutem Positioning. Overlay: Dunkel-Ebene `rgba(17,17,17,0.6)` + B&W-Filter `filter: grayscale(100%)` auf das Bild. Roter Akzent-Overlay als halbtransparentes `div` mit `background: rgba(217,69,43,0.15)`. `<h1>` und `<p>` als absolut positionierter Text, vertikal mittig.

- [ ] **Step 4: index.astro implementieren**

`site/src/pages/index.astro` — Layout, Hero, dann vier Sektionen:
1. `<Hero image="/images/hero-band.jpg" title="Sticky Fingers" subtitle="Tirol · 1981" />`
2. Musik-Streifen (dunkler Hintergrund, 2 `<audio preload="none" src="...">` Elemente mit Plyr-Initialisierung im `<script>`, Link „Alle Alben →" auf `/musik`)
3. Geschichte-Intro (heller Hintergrund, Textauszug mit „Fiawabrunn", Link „Mehr lesen →" auf `/die-band`)
4. Galerie-Vorschau (`data-section="gallery-preview"`, 6 `<img loading="lazy">` Tags, Link „Alle Fotos →" auf `/fotos`)

- [ ] **Step 5: Tests bestehen lassen**

```bash
cd site && npm run build && npx playwright test tests/pages.spec.ts
```

Erwartet: alle 3 neuen Tests PASS

- [ ] **Step 6: Commit**

```bash
git add site/src/components/Hero.astro site/src/pages/index.astro
git commit -m "feat: Home-Seite – Hero, Musik-Streifen, Geschichte-Intro, Galerie-Vorschau"
```

---

### Task 6: Musik-Seite

**Files:**
- Create: `site/src/data/albums.ts`
- Create: `site/src/components/AudioAlbum.astro`
- Create: `site/src/components/AudioTrack.astro`
- Create: `site/src/pages/musik.astro`

**Interfaces:**
- Consumes: `albums.ts`-Daten; Plyr.js aus Task 5; Audio-Dateien aus Task 2
- Produces: `/musik` Route mit 6 Alben, 21 Tracks, Plyr.js-Player

- [ ] **Step 1: Failing Tests hinzufügen**

```typescript
test('musik: alle 6 Albumtitel vorhanden', async ({ page }) => {
  await page.goto('/musik');
  for (const title of [
    'For Friends Only', '...but we like it', 'Fiawabrunnerisch',
    'BAJO 2 4 U', 'Asphalt#2', 'Gerberei Live'
  ]) {
    await expect(page.getByText(title)).toBeVisible();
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
```

- [ ] **Step 2: albums.ts anlegen**

`site/src/data/albums.ts`:

```typescript
export interface Track { title: string; file: string; }
export interface Album {
  id: string; title: string; year: string; lineup: string; tracks: Track[];
}
export const albums: Album[] = [ /* ... */ ];
```

Daten: alle 6 Alben und 21 Tracks aus der Spec-Tabelle, file-Pfade als `/audio/<album-id>/<track-slug>.mp3`.

- [ ] **Step 3: AudioTrack.astro implementieren**

`site/src/components/AudioTrack.astro` — Signatur: `Props: { track: Track }`. Rendert `<audio preload="none" src={track.file}>` in einem Plyr-Wrapper-`<div>`. Tracktitel als `<span>`.

- [ ] **Step 4: AudioAlbum.astro implementieren**

`site/src/components/AudioAlbum.astro` — Signatur: `Props: { album: Album }`. Rendert Album-Header (Titel in H2, Jahr, Besetzungs-Badge) + `<AudioTrack track={track} />` für jeden Track.

- [ ] **Step 5: musik.astro implementieren**

`site/src/pages/musik.astro` — importiert `albums`, rendert `<AudioAlbum album={album} />` für jedes der 6 Alben, plus Video-Block (`<video src="/audio/video.mp4">`) nach den Alben falls vorhanden.

- [ ] **Step 6: Tests bestehen lassen**

```bash
cd site && npm run build && npx playwright test tests/pages.spec.ts
```

Erwartet: beide neuen Tests PASS

- [ ] **Step 7: Commit**

```bash
git add site/src/data/albums.ts site/src/components/AudioAlbum.astro site/src/components/AudioTrack.astro site/src/pages/musik.astro
git commit -m "feat: Musik-Seite – 6 Alben, 21 Tracks, Plyr.js-Player"
```

---

### Task 7: Fotos-Seite

**Files:**
- Create: `site/src/components/PhotoGallery.astro`
- Create: `site/src/pages/fotos.astro`

**Interfaces:**
- Consumes: 54 Galerie-Fotos aus Task 2; lightgallery.js (Installation in diesem Task)
- Produces: `/fotos` Route mit 54 Fotos in 4 Gruppen, Lightbox-Ansicht

- [ ] **Step 1: lightgallery.js installieren**

```bash
cd site && npm install lightgallery
```

- [ ] **Step 2: Failing Tests hinzufügen**

```typescript
test('fotos: genau 54 Galerie-Bilder vorhanden', async ({ page }) => {
  await page.goto('/fotos');
  const items = page.locator('[data-lg-src]');
  await expect(items).toHaveCount(54);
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
```

- [ ] **Step 3: PhotoGallery.astro implementieren**

`site/src/components/PhotoGallery.astro` — Signatur: `Props: { photos: Array<{ src: string; alt: string }>; groupId: string }`. Rendert `<div id={groupId}>` als lightgallery-Container mit je einem `<a data-lg-src={photo.src} class="gallery-item"><img src={photo.src} loading="lazy" alt={photo.alt} /></a>`. Lightgallery-Initialisierung für `#${groupId}` in `<script>`.

- [ ] **Step 4: fotos.astro implementieren**

`site/src/pages/fotos.astro` — 4 Sektionen mit Überschriften und je einem `<PhotoGallery>`:
- Gruppe 1xx „Besetzungen" (18 Fotos)
- Gruppe 2xx „Konzerte 1993–2003" (10 Fotos)
- Gruppe 3xx „Porträts" (14 Fotos)
- Gruppe 4xx „Veranstaltungen" (10 Fotos)

Photo-Arrays mit exakten Dateinamen aus der Spec-Analyse.

- [ ] **Step 5: Tests bestehen lassen**

```bash
cd site && npm run build && npx playwright test tests/pages.spec.ts
```

Erwartet: beide neuen Tests PASS

- [ ] **Step 6: Commit**

```bash
git add site/src/components/PhotoGallery.astro site/src/pages/fotos.astro
git commit -m "feat: Fotos-Seite – 54 Fotos in 4 Gruppen, lightgallery.js Lightbox"
```

---

### Task 8: Die-Band-Seite

**Files:**
- Create: `site/src/data/members.ts`
- Create: `site/src/pages/die-band.astro`

**Interfaces:**
- Consumes: Bandgeschichte aus `01_Recherche/Bandgeschichte_Quelle_thestickies.at.md`; `members.ts`
- Produces: `/die-band` Route mit vollständigem Fließtext und Mitglieder-Tabelle

- [ ] **Step 1: Failing Tests hinzufügen**

```typescript
test('die-band: Bandgeschichte enthält Iron Maiden', async ({ page }) => {
  await page.goto('/die-band');
  await expect(page.locator('body')).toContainText('Iron Maiden');
});

test('die-band: Mitgliederliste enthält Ebbrecht', async ({ page }) => {
  await page.goto('/die-band');
  await expect(page.locator('body')).toContainText('Ebbrecht');
});
```

- [ ] **Step 2: members.ts anlegen**

`site/src/data/members.ts`:

```typescript
export interface Member { name: string; role: string; period: string; }
export const members: Member[] = [ /* alle 15 Mitglieder aus Spec */ ];
```

Daten: alle Einträge aus der Spec-Mitglieder-Tabelle (Gründungsmitglieder + chronologische Nachfolger + Sängerinnen).

- [ ] **Step 3: die-band.astro implementieren**

`site/src/pages/die-band.astro` — Bandgeschichte als HTML-Block (1:1 aus `01_Recherche/Bandgeschichte_Quelle_thestickies.at.md`, in Astro als Inline-HTML-Zeichenkette). Mitglieder-Tabelle mit `members.ts` Daten (Name, Instrument, Zeitraum). Kein Timeline-Widget nötig — geordnete Liste mit Jahreszahlen genügt.

- [ ] **Step 4: Tests bestehen lassen**

```bash
cd site && npm run build && npx playwright test tests/pages.spec.ts
```

Erwartet: beide neuen Tests PASS

- [ ] **Step 5: Commit**

```bash
git add site/src/data/members.ts site/src/pages/die-band.astro
git commit -m "feat: Die-Band-Seite – Bandgeschichte, Mitgliederliste"
```

---

### Task 9: Kontakt-Seite

**Files:**
- Create: `site/src/pages/kontakt.astro`

**Interfaces:**
- Consumes: Kontaktdaten aus Spec (verbatim); Impressum-Text von thestickies.at/thestickies-impressum.html
- Produces: `/kontakt` Route mit Netlify-Forms-Formular, Impressum, Datenschutz

- [ ] **Step 1: Failing Tests hinzufügen**

```typescript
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
```

- [ ] **Step 2: kontakt.astro implementieren**

`site/src/pages/kontakt.astro` — drei Abschnitte:

**1. Kontaktformular:**
```html
<form name="kontakt" method="POST" data-netlify="true" netlify-honeypot="bot-field">
  <input type="hidden" name="form-name" value="kontakt" />
  <input type="hidden" name="bot-field" />
  <!-- Felder: name, email (type=email, required), message (textarea, required) -->
  <!-- Submit-Button -->
</form>
```

**2. Impressum:** Vollständiger Text aus thestickies.at/thestickies-impressum.html: Medieninhaber, Anschrift, Kontakt, Urheberrechthinweis.

**3. Datenschutz:** Netlify-Hosting-Hinweis (Datenschutzbestimmungen Netlify Inc., EU-Standardvertragsklauseln), Cloudflare Web Analytics (anonym, kein Cookie, keine persönlichen Daten), keine externen Font-Aufrufe, Beschwerde bei dsb.gv.at.

- [ ] **Step 3: Tests bestehen lassen**

```bash
cd site && npm run build && npx playwright test tests/pages.spec.ts
```

Erwartet: alle 4 neuen Tests PASS

- [ ] **Step 4: Commit**

```bash
git add site/src/pages/kontakt.astro
git commit -m "feat: Kontakt-Seite – Netlify Forms (Honeypot), Impressum, Datenschutz DSG/dsb.gv.at"
```

---

### Task 10: GitHub-Push + Netlify-Deploy

**Files:**
- Modify: `.gitignore` (site/node_modules, site/dist ergänzen)
- Create: `03_Ergebnisse/StiFi-Website_Deploy_Abnahme_2026-12-<dd>.md`

**Interfaces:**
- Consumes: alle vorherigen Tasks (komplette `site/`); bestehende Netlify- und GitHub-Verbindung
- Produces: Live-Site auf Netlify-Preview-URL, Domain thestickies.at konfiguriert

- [ ] **Step 1: .gitignore prüfen**

Folgende Einträge müssen vorhanden sein: `site/node_modules/`, `site/dist/`, `site/.astro/`. Fehlende ergänzen.

- [ ] **Step 2: GitHub-Repository anlegen**

```bash
gh repo create thestickies-website --public --source=. --push
```

Oder via GitHub MCP. Repo-Name: `thestickies-website`.

- [ ] **Step 3: Netlify-Site anlegen**

Via Netlify MCP: neue Site anlegen, Build-Command aus `netlify.toml` übernehmen, Publish-Dir `site/dist`, mit GitHub-Repo verbinden. Deploy wird nach Push automatisch gestartet.

- [ ] **Step 4: Netlify-Deploy prüfen**

Deploy-Log auf Fehler prüfen. Preview-URL in Browser öffnen, alle 5 Seiten aufrufen, Mobile-Viewport testen.

- [ ] **Step 5: Domain thestickies.at konfigurieren**

Via Netlify MCP oder Dashboard: Custom Domain `www.thestickies.at` und Redirect `thestickies.at` → `www.thestickies.at` eintragen. DNS-Konfiguration für Erich dokumentieren (was er beim Domain-Registrar ändern muss: A-Record/CNAME auf Netlify-Server).

- [ ] **Step 6: Abnahme-Protokoll**

`03_Ergebnisse/StiFi-Website_Deploy_Abnahme_<datum>.md` — Deploy-URL, Build-Zeit, alle 5 Seiten auf mobil + desktop spot-geprüft (Screenshot), Formulareingabe auf Preview-URL getestet, Cloudflare-Platzhalter-Kommentar im HTML bestätigt.

- [ ] **Step 7: Abschluss-Commit**

```bash
git add 03_Ergebnisse/ .gitignore
git commit -m "feat: Netlify-Deploy, Abnahmeprotokoll, Domain-Konfiguration dokumentiert"
git push origin master
```

---

*Dieser Plan gilt als freigegeben, sobald Erich die Ausführungsmethode bestätigt.*
