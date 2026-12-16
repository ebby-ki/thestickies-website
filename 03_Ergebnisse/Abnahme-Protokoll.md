# Abnahme-Protokoll – thestickies.at

**Datum:** 17.12.2026  
**Projekt:** StiFi-Website – Sticky Fingers  
**Branch:** develop / main (GitHub: ebby-ki/thestickies-website)

---

## Ergebnis

Vollständige, statische Website für die Band Sticky Fingers (thestickies.at) auf Basis von Astro.js + Tailwind CSS 4. Alle 10 Implementierungs-Tasks abgeschlossen, 19 Playwright-Tests bestanden.

---

## Seiten

| Seite | URL | Status |
|---|---|---|
| Home | / | ✅ |
| Musik | /musik | ✅ |
| Fotos | /fotos | ✅ |
| Die Band | /die-band | ✅ |
| Kontakt | /kontakt | ✅ |
| Impressum | /impressum | ✅ (Redirect → /kontakt#impressum) |
| Datenschutz | /datenschutz | ✅ (Redirect → /kontakt#datenschutz) |

---

## Features

- 6 Alben, 21 Tracks mit Plyr.js Audio-Player
- 53 Fotos in 4 Gruppen mit lightgallery.js Lightbox
- Bandgeschichte + 16 Mitglieder (chronologisch)
- Netlify Forms Kontaktformular mit Honeypot-Spam-Schutz
- Impressum + Datenschutzerklärung (DSG/DSGVO, dsb.gv.at)
- Responsive Design (Mobile-Hamburger-Menu)
- Lokale Fonts (kein CDN): Oswald, Source Serif 4, Special Elite
- Cloudflare Web Analytics-Platzhalter (Token nach Go-Live eintragen)

---

## GitHub

- Repository: https://github.com/ebby-ki/thestickies-website
- Branches: `main` (= develop, identisch), `develop`
- Commits: 10 Tasks + Docs

---

## Netlify

- Site angelegt: **thestickies-website** (ID: `ab73aabf-b68c-4276-884e-935b6b8f440e`)
- URL (sobald deployed): https://thestickies-website.netlify.app
- Team: KI-Masterclass (ebby67)

### GitHub-Integration einrichten (1× manuell im Netlify Dashboard)

1. https://app.netlify.com/projects/thestickies-website aufrufen
2. **Site configuration → Build & deploy → Continuous deployment**
3. **"Link to Git provider"** → GitHub → Repository `ebby-ki/thestickies-website`
4. Branch: `main`
5. Build command: `npm --prefix site install && npm --prefix site run build`
6. Publish directory: `site/dist`
7. **Save** → Deploy automatisch gestartet

Nach dem ersten Deploy ist die Site unter https://thestickies-website.netlify.app erreichbar.

---

## Domain thestickies.at konfigurieren

### Schritt 1 – Custom Domain in Netlify hinzufügen

1. Netlify Dashboard → Site `thestickies-website` → **Domain management**
2. **"Add custom domain"** → `thestickies.at` eingeben → **Verify**
3. Netlify zeigt die DNS-Einträge, die beim Domain-Provider gesetzt werden müssen

### Schritt 2 – DNS-Einträge beim Domain-Provider setzen

Netlify empfiehlt einen **ALIAS/ANAME-Eintrag** für die Apex-Domain:

| Typ | Name | Ziel |
|---|---|---|
| ALIAS oder ANAME | @ (oder thestickies.at) | `thestickies-website.netlify.app` |

Alternativ (wenn ALIAS nicht unterstützt wird) – A-Records:
- Netlify zeigt die aktuellen IPs im Dashboard (Load Balancer IPs ändern sich selten, immer aus dem Dashboard nehmen)

Für `www.thestickies.at`:

| Typ | Name | Ziel |
|---|---|---|
| CNAME | www | `thestickies-website.netlify.app` |

> **Hinweis:** Die exakten Werte immer aus dem Netlify Dashboard nehmen (können sich ändern).

### Schritt 3 – HTTPS automatisch (Let's Encrypt)

Netlify stellt das SSL-Zertifikat automatisch aus, sobald die DNS-Einträge propagiert sind (meist 5–60 Minuten). Kein manueller Schritt nötig.

---

## Cloudflare Web Analytics – Token eintragen

Nach Go-Live in `site/src/layouts/Layout.astro` den Platzhalter-Kommentar durch den echten Token ersetzen:

```html
<!-- Cloudflare Web Analytics -->
<script defer src='https://static.cloudflareinsights.com/beacon.min.js'
  data-cf-beacon='{"token": "DEIN_TOKEN_HIER"}'></script>
```

Token-Erstellung: https://dash.cloudflare.com → Web Analytics → neue Property für thestickies.at

---

## Tests

19 Playwright-Tests, alle bestanden (Stand 17.12.2026):
- Design: 3 Tests (Farben, Fonts, Hero)
- Navigation: 2 Tests (Desktop-Links, Mobile-Hamburger)
- Footer: 1 Test
- Home: 3 Tests (Hero, Musik-Vorschau, Galerie)
- Musik: 2 Tests (Alben, Tracks)
- Fotos: 2 Tests (Gruppen, Anzahl)
- Die Band: 2 Tests (Geschichte, Mitglieder)
- Kontakt: 4 Tests (Formular, Honeypot, direkte Kontaktdaten, Impressum-Anker)

```
npx playwright test --reporter=list
```
