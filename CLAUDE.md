# StiFi-Website – Sticky Fingers

Stand 16.12.2026. Kompakte Arbeitsübersicht; globale persönliche Regeln gelten zusätzlich.

## Auftrag und Ablage

- Zweck: Kompletter Neuaufbau der Website für die Tiroler Rockband „Sticky Fingers" (thestickies.at). Strategie → Marke → Designsystem → Website.
- Frist: offen (noch nicht vereinbart). Budget: offen. Empfänger: Sticky Fingers (Band). Deploy-Ziel: Netlify (bereits verbunden).
- Projekt `C:\KI-Umgebung\work\StickyFingers\StiFi-Website`; Quelldaten `C:\KI-Umgebung\source\Source_StickyFingers` nur lesend.
- Aufgaben [todo](tasks/todo.md), Korrekturen [lessons](tasks/lessons.md), [Entscheidungen](04_Entscheidungen/Entscheidungen.md).
- Nichts bauen, bevor nicht Strategie, Markendefinition und alle notwendigen Vorlagen besprochen und freigegeben sind.

## Projektkontext – Was wir über die Band wissen

- Band: Sticky Fingers, gegründet 1981 in „Fiawabrunn", Tirol. Domain thestickies.at weil stickyfingers.at vergeben war — Bandname bleibt Sticky Fingers.
- Genre: Rhythm & Blues, Rock 'n' Roll. Slogan: „Denn Rock 'n' Roll, das tut wohl!"
- 6 Alben: For Friends Only (1984), ...but we like it, Fiawabrunnerisch, BAJO 2 4 U (Babsi & Jo Duo), Asphalt#2 Live in der Gerberei (20.05.2009), Gerberei Live
- Domain: thestickies.at (bereits Eigentum; Domain-Zertifikat in Source_StickyFingers). Kein Hosting-Wechsel nötig, Netlify.
- Kontakt/Impressum: Joe Lichtmannegger, Lindauweg 16a, 6391 Fieberbrunn, +43 699 102 36 204, liachtei@gmail.com
- Mitglieder (chronologisch): Joe Lichtmannegger (Gesang/Gitarre), Erwin Raffler (Gesang/Gitarre), Harald Lanzinger (Bass), Helmut Pletzenauer (Schlagzeug) → Pletzer Mich (Bass) → Schwaiger Arno (Bass), Graf Walter (Schlagzeug) → Wieser Kurt (Gitarre), Neubauer Peter (Synthi) → Ebbrecht Erich/Ebby (Schlagzeug) → Batural Kaan (Bass), Pletzenauer Babsi (Bass) | Sängerinnen: Gerlinde, Babsi, Lizzy, Tina, Mariko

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
- 17.12.2026: Implementierung abgeschlossen (Tasks 1–10). GitHub: ebby-ki/thestickies-website. Netlify-Site angelegt (thestickies-website, ID ab73aabf). Ausstehend: GitHub-Integration in Netlify Dashboard einrichten (Anleitung: 03_Ergebnisse/Abnahme-Protokoll.md).
