---
name: edel-produktseite
description: Edle, ruhige Produkt- oder Werbeseite im Stil der um8-Seite (um-8.de) bauen oder eine bestehende Seite in diesen Stil bringen. Volle Breite, dunkler Hero mit echtem Gerät vor dem Titel, eine Markenfarbe als ein Wert, scharfe Aufnahmen der echten App, Anti-KI-Regeln.
---

# Edle Produktseite (Stil um8, Stand 13.12.2026)

Vorbild: Werbeseite um-8.de (Repo `Titus-Leo/um8`, Branch `site`, Ordner `site/`). Bei Fragen dort nachsehen, nicht raten: `site/assets/style.css`, `site/assets/site.js`, `site/README.md`.

Zusammen mit `design-taste-frontend` und `impeccable` nutzen. Dieser Skill legt die Richtung fest, die beiden prüfen die Ausführung.

## Haltung

- Ruhig, teuer, wenig Worte. Die echte App ist das Bild, keine Illustrationen, keine Stockfotos, keine KI-Bilder.
- Volle Breite auch auf 2K und 4K (`--wide: 2400px`), Geräte wachsen mit `vw`. Titus hat einen 2560x1440-Monitor: dort prüfen.
- Bewegung ja (3D-Kippen, Ring, Film, Auftakt beim Laden), aber kein Inhalt, der erst beim Scrollen erscheint oder hochzählt.
- Statisch: HTML, eine CSS-Datei, eine JS-Datei, ohne Framework. Ohne Skript bleibt alles les- und bedienbar.

## Anti-KI-Regeln (hart)

- Kaum Icons, keine Seitenstreifen (`border-left` als Akzent), kein Glow, keine Verläufe, kein Glas, kein Verlaufstext.
- Keine gesperrten Großbuchstaben-Eyebrows über Abschnitten, keine Nummern 01/02/03 als Deko.
- Keine Gedankenstriche (– —) im sichtbaren Text, höchstens ein Mittelpunkt je Zeile, keine Zierpunkte.
- Keine erfundenen Zahlen, Kundenstimmen oder Logos. Nur Aussagen, die das Produkt wirklich kann.
- Keine identischen Kartenraster mit Icon, Überschrift, Text.

## Farbe: ein Wert

Die Markenfarbe ist genau eine Variable. Alles andere (hell, tief, Text darauf, Fokus, Auswahl) wird daraus abgeleitet, mit Ersatzwerten für alte Browser:

```css
:root { --marke: #9fd3f2; }
:root { --marke-hell: #bfe2f7; --marke-tief: #1f6496; --marke-auf: #06121b; }
@supports (color: oklch(from red l c h)) {
  :root {
    --marke-hell: oklch(from var(--marke) calc(l + 0.05) c h);
    --marke-tief: oklch(from var(--marke) 0.47 min(calc(c * 1.6), 0.16) h);
    --marke-auf: oklch(from var(--marke) clamp(0.17, calc((0.66 - l) * 100), 1) 0.02 h);
  }
}
```

- Hell: Akzent, Links, Fokus = `--marke-tief` (Kontrast auf Weiß). Dunkel: Akzent = `--marke`, Text auf Knöpfen = `--marke-auf`.
- Glow, Druckzustand, Auswahl mit `color-mix(in oklab, var(--marke) …)`, nie feste Farben.
- Hat das Produkt eine App, liest sie dieselbe Datei (um8: `resources/css/marke.css`, `theme.ts` per `?raw`).
- Farbwechsel heißt: Ersatzwerte, Logo/Favicon/PNG, alle Aufnahmen, Hero, Film, og-Bild neu und `?v=` erhöhen.
- Farben vorher als Vorschau zeigen (mehrere Varianten nebeneinander als Bild), nicht nur beschreiben. Orange gehört mITgedacht, nicht für andere Marken nehmen.

## Typo und Raster

- Eine Familie in vielen Schnitten, selbst gehostet (um8: Archivo variabel, `font-stretch` 62 bis 125 %). Keine Google-Fonts-Requests.
- Überschriften leicht: `font-weight: 300; font-stretch: 112%; letter-spacing: -0.04em; line-height: 0.98; text-wrap: balance`. Hero bis etwa `clamp(3rem, 1rem + 5vw, 9.5rem)`.
- Fließtext 1.0625 bis 1.3rem, Zeilen höchstens etwa 65 Zeichen, `text-wrap: pretty`.
- Satzende der Hero-Überschrift mit einem kleinen Quadrat in Markenfarbe statt Punkt (ein Markenzeichen, nicht in jeder Überschrift).
- Abschnitte abwechselnd hell und tiefschwarz (`#050607`), Text auf Schwarz `rgb(238 242 239 / 0.82)`.

## Hero

- Tiefschwarz, volle Höhe. Hinten ein Video (nur der Rechner mit der App, langsam schwebend), vorne ein echtes Handy als DOM-Gerät mit laufender Aufnahme.
- Das Handy steht vor dem Titel und überdeckt ihn ein Stück (`margin-left: -0.4em` bei gleicher Schriftgröße), der Titel bleibt lesbar.
- Handy hochkant: Video unter dem Text, nichts liegt übereinander. Tablet hochkant: ohne Handy.
- Auftakt: Wörter steigen einzeln aus einer Maske, das Bild blendet aus dem Schwarz auf, das Handy dreht sich ein. Einmalig, nur Transform und Deckkraft, bei „weniger Bewegung“ aus.
- Ein Knopf „Videos anhalten“ hält alle Videos und den Ring an (WCAG 2.2.2).

## Geräte in CSS

- Handy: Seitenverhältnis 600:1298, Rand 11 px, Radius 52 px, Rückseite als zweite Ebene mit `translateZ(-14px)`.
- Laptop: Bildschirm 16:10 mit schmalem Rand (10 px, unten 14 px), vorne eine flache Kante mit Daumenmulde statt eines 3D-Unterteils.
- Leicht gekippt (`rotateY(-10deg) rotateX(4deg)`), beim Scrollen kippen sie mit (eine Variable `--p`, Transform auf dem Compositor). Keine Karten oder Sticker über den Geräten.
- Ring „Einmal rundherum“: zwölf echte Bildschirme, Halbmesser `max(w * 2.6, 36vw)`, Perspektive mit dem Halbmesser, dreht nur sichtbar, Antippen hält an.

## Aufnahmen der echten App (scharf)

Nie Screenshots von Hand. Playwright gegen eine lokale Instanz mit Demo-Daten:

1. Datenbank vor jeder Aufnahme zurücksetzen (Seeder), Uhr festlegen: `page.clock.install({ time: … })`, passend zum Datum der Demo-Daten.
2. Sichtbar unter Xvfb aufnehmen, nicht headless: headless liefert den Screencast nur in CSS-Pixeln. `xvfb-run -a -s "-screen 0 3400x3000x24"` und Chromium mit `--force-device-scale-factor=3` (Handy 390x844) bzw. 2 (Rechner 1440x900).
3. Tipp-Kreise in der Markenfarbe einblenden (44 px Kreis, 260 ms ein, 300 ms halten), dann klicken. Tippen langsam und menschlich.
4. Kodieren: `libx264 -preset slow -tune animation -crf 20` für HD, 21 für klein, `-movflags +faststart`, ohne Ton. Zwei Größen und `<source media="(min-resolution: 1.5dppx), (min-width: 1800px)">` für HD.
5. Poster als WebP aus dem ersten Bild, Standbilder für den Ring aus festen Zeitpunkten.

Film und Hero-Video entstehen auf einer eigenen Bühne (HTML-Seite mit CSS-3D-Geräten, die Einzelbilder der Aufnahmen zeigen). Jedes Bild bei `deviceScaleFactor: 3` (6K) als Screenshot rendern, parallel in Stücken, dann mit Lanczos auf 3840 und 2560 bzw. 1920 verkleinern. Erst eine Vorschau einzelner Zeitpunkte ansehen, dann alles rendern.

## Auslieferung

- Medien bekommen bei jeder Änderung ein höheres `?v=`, weil sie 30 Tage `immutable` gecacht werden. HTML immer `no-cache`.
- Strenge CSP: keine Inline-Styles oder Inline-Handler im HTML, keine externen Requests aus dem Browser.
- Hell/Dunkel: eine Wahl mit drei Möglichkeiten (Hell, Dunkel, Wie Gerät), im Kopf als kleines Menü (Popover) und im Fuß gleich. Vor dem Stylesheet ein Mini-Skript gegen Aufblitzen.
- Häufige Fragen weich aufklappen (Web Animations auf die Höhe von `<details>`).
- Suche: Themenseiten für die wichtigsten Suchbegriffe (z. B. „Tischreservierungssystem“) mit echtem Inhalt, FAQ und Brotkrumen als JSON-LD, Sitemap, `llms.txt`, KI-Crawler in `robots.txt` erlaubt.

## Prüfen vor dem Push

- Screenshots bei 2560x1440, 1440x900, 1280x800, Tablet hochkant und iPhone, hell und dunkel. Kein waagerechtes Scrollen, keine Konsolenfehler.
- Schärfe auf 2K bei DPR 1 an einem Ausschnitt prüfen (Text in den Aufnahmen muss scharf sein).
- Gedankenstriche im sichtbaren Text suchen: `grep -c "–\|—" *.html` muss 0 sein.
- Kontrast der Markenfarbe auf Weiß und Schwarz nachrechnen (Text 4.5:1).
