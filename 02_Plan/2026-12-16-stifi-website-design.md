# Design-Briefing: Sticky Fingers Website

**Version 1.3 | 16.12.2026 | Status: Entwurf – wartet auf Freigabe**

> *„Denn Rock 'n' Roll, das tut wohl!"* — Sticky Fingers

---

## Intent & Why

Sticky Fingers ist eine Tiroler Rockband, gegründet 1981 in Fiawabrunn. Die Domain lautet thestickies.at, weil stickyfingers.at nicht verfügbar war — der Bandname bleibt Sticky Fingers. Sie haben keine Auftritte mehr. Diese Website ist kein Marketing-Tool — sie ist ein digitales Denkmal für 45 Jahre echten Tiroler Rock 'n' Roll, gemacht für bestehende Fans, die Musik hören, Fotos anschauen und die Geschichte der Band erleben wollen.

---

## Ziele

1. Bestehende Fans können alle fünf Alben direkt im Browser hören
2. Die Bildwelt der Band (200+ Fotos) ist zugänglich und schön präsentiert
3. Die Bandgeschichte von 1981 bis heute wird würdig erzählt
4. Die Website fühlt sich authentisch und zeitlos an — kein Marketing, kein Werbeton

## Nicht-Ziele

- Kein Booking, keine Anfragen für Auftritte
- Kein Eventkalender / keine Termine
- Kein CMS, keine selbständige Pflege durch Bandmitglieder nötig
- Kein Social-Media-Feed oder externe Einbindungen

## Anti-Ziele (was als Misserfolg gilt)

- Generisch oder template-mäßig wirken
- Modern um der Modernität willen — der raue Charakter der Band soll spürbar bleiben
- Die Geschichte der Band in den Hintergrund drängen
- Zu langsam laden (Musikdateien sind groß)

---

## Rahmenbedingungen

- **Domain:** thestickies.at (bereits Eigentum der Band)
- **Hosting:** Netlify (kostenlos, bereits verbunden, Freigabe vorhanden)
- **Versionierung:** GitHub (bereits verbunden)
- **Statisch:** Kein CMS, kein Backend, keine Datenbank
- **Assets vorhanden:** 200+ Fotos (JPG), 5 Alben (MP3+OGG), 1 Video (MP4), originales Logo
- **Budget:** noch nicht definiert (Buildkosten: 0 EUR, da Netlify kostenlos)

---

## Design-Ansätze (ausgewertet)

| Ansatz | Stärke | Schwäche | Entscheidung |
|---|---|---|---|
| 1 — Schwarze Bühne | Maximale Atmosphäre | Geschichte geht unter | Verworfen |
| 2 — Fanzine/Presse | Geschichte stark | Zu wenig Rock-Feeling | Verworfen |
| **3 — Monument** | **Beides: Atmosphäre + Geschichte** | Aufwendiger | **Gewählt** |

**Warum Monument:** Eine Erinnerungsseite für 45 Jahre Bandgeschichte braucht beides — die emotionale Wucht der Fotos und den erzählerischen Raum für die Geschichte. Dunkle Hero-Bereiche für Atmosphäre, helle Textbereiche für Inhalt. Wie ein Album: Intro, Strophe, Refrain, Outro.

---

## Marke & Visuelles Design

### Logo

Das originale „Sticky Fingers"-Logo (schwarze Hand-drawn-Illustration auf rotem Hintergrund, zeigt Hände, Mikrofon und den Bandnamen) ist das richtige Fundament. Es hat Charakter, Authentizität und Jahrgang.

**Vorgehen:** Digitale Vektorialisierung als SVG — die raue, handgezeichnete Qualität bleibt vollständig erhalten. Das Logo wird für helle und dunkle Hintergründe in zwei Varianten aufbereitet (rote Version + weiße/transparente Version).

### Farbpalette

| Farbe | Hex | Verwendung |
|---|---|---|
| Nacht-Schwarz | `#111111` | Dunkle Sektionen, Header |
| Warm Off-White | `#F5F0E8` | Helle Sektionen, Fließtext-Hintergrund |
| Band-Rot | `#D9452B` | Akzente, Links, Audio-Player, Logo-Hintergrund |
| Warm Weiß | `#FAFAF8` | Text auf dunklem Grund |
| Dunkelgrau | `#1A1A1A` | Text auf hellem Grund |

### Typografie

| Rolle | Font | Stil |
|---|---|---|
| Headings (H1, H2) | Oswald | Bold, uppercase — der bestehende Markenfont bleibt |
| Fließtext | Source Serif 4 | Regular — wärmer als Roboto, liest sich wie ein Buch |
| Akzent / Zitate | Special Elite | Typewriter-artig — für Jahreszahlen, Zitate, Alben-Infos |

Alle Fonts: Google Fonts, kein Tracking, lokal geladen.

### Bildsprache

Haupt-Fotos im Hero-Bereich: Schwarz-Weiß mit rotem Akzent-Overlay. Galerie: Farbe. Das gibt der Startseite einen zeitlosen, monumentalen Charakter, während die Galerie die Lebendigkeit der Band zeigt.

---

## Seitenstruktur

### Navigation (sticky, schwarz)
`○ STICKY FINGERS` · Musik · Fotos · Die Band · Kontakt

---

### Seite 1: Home (Startseite)

```
┌─────────────────────────────────────────────────────┐
│  ○  STICKY FINGERS           Musik  Fotos  Band  ...  │  ← schwarz, sticky
├─ HERO (volle Bildschirmhöhe) ───────────────────────┤
│                                                     │
│   [Bestes Bandfoto, sw/rot-Overlay, full-width]     │
│                                                     │
│   STICKY FINGERS                                      │
│   Tirol · 1981 – heute                             │
│                                                     │
├─ Musikstreifen (dunkel) ────────────────────────────┤
│  ▶ ══════════  „For Friends Only" · 1984            │
│  ▶ ══════════  „...but we like it"                 │
│         → Alle Alben                               │
├─ Geschichte-Intro (hell, 2 Spalten) ────────────────┤
│  [Foto]  „Ende 1981 in Fiawabrunn                  │
│           gegründet…"           → Mehr lesen        │
├─ Galerie-Vorschau (dunkel, 6 Fotos) ────────────────┤
│  ░░░  ░░░  ░░░  ░░░  ░░░  ░░░    → Alle Fotos      │
├─ Footer (schwarz) ──────────────────────────────────┤
│  Logo · Kontakt · © Sticky Fingers                   │
└─────────────────────────────────────────────────────┘
```

---

### Seite 2: Musik

6 Alben als Kacheln mit Jahreszahl, Besetzungshinweis und vollständiger Trackliste. Jeder Track direkt abspielbar. 1 MP4-Video als zusätzlicher Block auf dieser Seite.

---

### Seite 3: Fotos

Galerie mit **54 kuratierten Einzelfotos** (bereits durch die Band auf der bestehenden Website ausgewählt und in 4 Gruppen geordnet):

| Gruppe | Anzahl | Inhalt |
|---|---|---|
| 1xx | 18 | Aktuelle Bandfotos, Besetzungen (bajo, gerlinde-u-joe, ebby-konzert …) |
| 2xx | 10 | Konzertfotos 1993–2003 (datiert nach Jahr) |
| 3xx | 14 | Einzelporträts, gescannte Analogfotos |
| 4xx | 10 | Veranstaltungsfotos (Mariazell, Rockstadl, Gerberei …) |

Zusätzlich als separates Element: **3 PNG-Collagen** „Rock Impressionen aus 20 Jahren" (Teil 1–3, je ~20 Fotos montiert) — optional einsetzbar als Intro-Bild oder Galerie-Header.

**Quelle:** Fotos von thestickies.at/media/images/ herunterladen (während Umsetzung) sowie aus C:\KI-Umgebung\source\Source_StickyFingers\Backup-Daten\content\media\images\ (hashed filenames, Zuordnung via Bildvergleich).

Lightbox-Ansicht (lightgallery.js). Keine weitere Auswahl durch Erich nötig — Kuratierung durch die Band bereits auf der bestehenden Website erfolgt.

---

### Seite 4: Die Band

Bandgeschichte als erzählender Fließtext. Timeline von 1981 bis heute. Mitgliederliste. **Textinhalt kommt von Erich/Band** (Fakten, Daten, Namen).

---

### Seite 5: Kontakt

Einfaches Formular (Name, E-Mail, Nachricht). Kein Booking-Kontext, nur allgemeiner Kontakt. Backend: Netlify Forms — kein eigener Server nötig. **Ziel-E-Mail-Adresse der Band von Erich.**

---

## Technischer Stack (Entscheidung)

| Baustein | Warum |
|---|---|
| **Astro.js** | Statischer Generator, schnell, kein JavaScript-Overhead für einfache Seiten |
| **Tailwind CSS** | Utility-first, kein extra CSS-Framework-Ballast |
| **Fonts lokal** | @font-face mit lokalen woff2-Dateien, kein CDN-Aufruf (wie 69intheshade) |
| **Plyr.js** | Schlanker, zugänglicher HTML5-Audio-Player, anpassbar |
| **lightgallery.js** | Beste Lightbox-Galerie, zugänglich, mobil-kompatibel |
| **Netlify Forms** | Kontaktformular ohne Backend, bereits verbunden |
| **Cloudflare Web Analytics** | Anonyme Statistik, kein Cookie (wie 69intheshade) |
| **GitHub** | Versionierung, bereits verbunden |

---

## Musik-Assets (aus ID3-Tags rekonstruiert)

22 MP3-Dateien, 6 Alben, 21 eindeutige Tracks. Alle Album-Namen von Erich bestätigt.

| Displayname | ID3-Name | Jahr | Besetzung | Tracks |
|---|---|---|---|---|
| **For Friends Only** | Sticky LP | 1984 | Band | Cheating Ladies · Waiting for the train · Big Black Chevrolet · 20th Century Lover · Boogie Man |
| **...but we like it** | ...but we like it | — | Band | Coming back · Sitting by the fire · Really got a feeling · Just another day · Take my hand |
| **Fiawabrunnerisch** | Fiawabrunnerisch | 2015 | Band | Brauna Zucka · Warum, wieso, weshalb… · Kloane Prinzessin · Wuidseelodasaitn (auch 1992-Version vorhanden) |
| **BAJO 2 4 U** | 2 4 U | — | Babsi & Jo (Duo) | Strong enough · No love |
| **Asphalt#2 – Live in der Gerberei** | Asphalt!#02 | 20.05.2009 | Band (live) | Too many people · Love sneaking up |
| **Gerberei Live** | Gerberei live | — | Band (live) | Country boy · Coming back |

Zusätzlich: 1 MP4-Video → auf Musik-Seite als eigener Block.

---

## Kontakt und Impressum (von bestehender Website übernommen)

**Verantwortlich:** Joe Lichtmannegger · Lindauweg 16a · 6391 Fieberbrunn  
**Telefon:** +43 699 102 36 204 · **E-Mail:** liachtei@gmail.com  
**Internet:** www.thestickies.at

Vollständiger Impressumstext aus thestickies.at/thestickies-impressum.html übernommen (Haftungshinweis, Bildnachweise, Urheberrecht).

---

## Mitgliederliste (chronologisch, von Erich)

| Zeitraum | Mitglied | Instrument |
|---|---|---|
| Gründung 1981 | Joe Lichtmannegger | Gesang, Gitarre |
| Gründung 1981 | Erwin Raffler | Gesang, Gitarre |
| Gründung 1981 | Harald Lanzinger | Bass |
| Gründung 1981 | Helmut Pletzenauer | Schlagzeug |
| Danach | Pletzer Mich | Bass |
| Danach | Schwaiger Arno | Bass |
| Danach | Graf Walter | Schlagzeug |
| Danach | Wieser Kurt | Gitarre |
| Danach | Neubauer Peter | Synthesizer |
| Danach | Ebbrecht Erich (Ebby) | Schlagzeug |
| Danach | Batural Kaan | Bass |
| Danach | Pletzenauer Babsi | Bass |
| Sängerinnen | Gerlinde, Babsi, Lizzy, Tina, Mariko | Gesang |

---

## Datenschutz (Ansatz wie 69intheshade-Website)

- Hosting-Hinweis Netlify (IP, Logdaten, EU-Standardvertragsklauseln)
- Cloudflare Web Analytics (anonym, kein Cookie)
- Keine externen Font-Aufrufe (alles lokal)
- Keine Cookies für Tracking
- Österreichische Datenschutzbehörde (dsb.gv.at) als Beschwerdeadresse

Datenschutz + Impressum auf Kontakt-Seite (wie 69intheshade), keine eigene Unterseite nötig.

---

## Bandgeschichte (gesichert)

Text 1:1 von thestickies.at/index.html, abgerufen 16.12.2026. Gespeichert in [01_Recherche/Bandgeschichte_Quelle_thestickies.at.md](../01_Recherche/Bandgeschichte_Quelle_thestickies.at.md). Wird unverändert auf der Seite „Die Band" verwendet.

Wichtige Fakten aus dem Text:
- Ö3-Airplay von „Waiting for the Train" (von „For Friends Only", 1984)
- Popodromfinale erreicht (bedeutendster österreichischer Bandwettbewerb der 80er)
- Support für Iron Maiden auf der Donauinsel Wien
- Konzert mit Canned Heat (Woodstock-Legende)
- Letztes Format: Honky Tonk Acoustic Rock Duo (Lizzy als Sängerin, Markus Niedermoser Gitarre)

---

## Offene Punkte (kein Blocker für den Start)

1. **Cloudflare Analytics**: Token nach Go-Live eintragen

✓ ~~Fotoauswahl~~: 54 Fotos bereits durch die Band auf bestehender Website kuratiert — wird 1:1 übernommen.

---

## Was der Builder (ich) selbst entscheidet

- Konkrete CSS-Werte, Abstände, Animationen
- Reihenfolge der Fotos in der Galerie (nach Vorauswahl)
- Bildoptimierung für Web (Komprimierung, Formate)
- SVG-Vektorialisierung des Logos

---

*Dieses Dokument gilt als freigegeben, sobald Erich es bestätigt.*
