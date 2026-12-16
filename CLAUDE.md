# StiFi-Website – The Stickies

Stand 16.12.2026. Kompakte Arbeitsübersicht; globale persönliche Regeln gelten zusätzlich.

## Auftrag und Ablage

- Zweck: Kompletter Neuaufbau der Website für die Tiroler Rockband „The Stickies" (thestickies.at). Strategie → Marke → Designsystem → Website.
- Frist: offen (noch nicht vereinbart). Budget: offen. Empfänger: The Stickies (Band). Deploy-Ziel: Netlify (bereits verbunden).
- Projekt `C:\KI-Umgebung\work\StickyFingers\StiFi-Website`; Quelldaten `C:\KI-Umgebung\source\Source_StickyFingers` nur lesend.
- Aufgaben [todo](tasks/todo.md), Korrekturen [lessons](tasks/lessons.md), [Entscheidungen](04_Entscheidungen/Entscheidungen.md).
- Nichts bauen, bevor nicht Strategie, Markendefinition und alle notwendigen Vorlagen besprochen und freigegeben sind.

## Projektkontext – Was wir über die Band wissen

- Band: The Stickies (früher: Sticky Fingers), gegründet 1981 in „Fiawabrunn", Tirol
- Genre: Rhythm & Blues, Rock 'n' Roll
- 5 Alben (inkl. Live): For Friends Only (1984), ...but we like it, Fiawabrunnerisch, Acoustic Rock Duo, Live in der Utopia 1988
- Domain: the-stickies.at / thestickies.at (bereits Eigentum der Band; Domain-Zertifikat in Source_StickyFingers)

## Bestehende Website (Ist-Stand)

- CMS: „Campfire Responsive" Template v14.3 (österreichischer Baukasten)
- Farben: Schwarz #000000, Rot #D9452B, Dunkelgrau #333333, Weiß #FFFFFF
- Fonts: Oswald (Headings), Roboto (Body)
- Logo: Generischer schwarzer Kreis „ROCK & ROLL"
- Seiten: Home, Musik, Fotosite (3 Hauptseiten + Alben-Unterseite)
- Letztes Backup: 13.07.2026

## Assets aus Source_StickyFingers

- 200+ Fotos (JPG) in `Backup-Daten/content/media/images/`
- Audio: 5 Alben als MP3+OGG in `Backup-Daten/content/media/files/`
- 1 Video (MP4)
- Logo (JPG) + Logo-White (PNG) in `layouts/Campfire Responsive/variants/01-campfire-angepasst/assets/`
- Domain-Zertifikat PDF in `StiFi-Domain/`

## Offene Kernfragen (vor Baubeginn zu klären)

1. Zielgruppe: Fans vs. Veranstalter/Booking vs. beides?
2. CMS-Anforderung: Sollen Band-Mitglieder selbst aktualisieren (z.B. Termine)?
3. Markenrichtung: Was soll sich gegenüber heute ändern, was soll bleiben?
4. Termine: Gibt es aktuelle/geplante Auftritte?

## Geplante Seitenstruktur (Entwurf, noch nicht freigegeben)

- Home → Hero + Bandstatement + nächster Auftritt
- Über uns → Geschichte, Mitglieder
- Musik → Alben + Audio-Player
- Fotos → Kuratierte Galerie
- Termine → Auftritte
- Kontakt → Booking + Kontakt

## Technischer Stack (Vorschlag, noch nicht freigegeben)

- Astro.js (statischer Site-Generator) + Tailwind CSS
- Deployment: Netlify (bereits verbunden)
- Versionierung: GitHub (bereits verbunden)
- Audio-Player: Plyr.js (HTML5)
- Galerie: lightgallery.js

## Werkzeuge und Verfügbarkeit

| Werkzeug | Zweck | Verfügbarkeit |
|---|---|---|
| Netlify MCP | Deployment, Preview | Global, bereits verbunden |
| GitHub MCP | Repository, Versionierung | Global, bereits verbunden |
| `frontend-design` Skill | UI/UX Designsystem | Verfügbar |
| `run` Skill | Lokale Vorschau | Verfügbar |
| Playwright | Browser-Tests | Verfügbar |

## Status

- 16.12.2026: Projekt angelegt, Ist-Analyse abgeschlossen, Kernfragen an Erich gestellt.
