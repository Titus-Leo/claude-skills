---
name: effekte-katalog
description: "Deutsche Statusliste für Mikrointeraktionen und Website-Effekte (aus Reels gesammelt): was erlaubt ist, mit welcher Auflage, was verboten ist. Trigger: „mehr Wow“, Animation oder Übergang einbauen, CSS-Feinschliff (Ecken, Rahmen, Farben, Höhen), Effektname aus einem Reel (Liquid glass, Odometer, Toast-Stack …), Design-Prüfung von Bewegung."
---

# Effekte-Katalog

Vokabular, keine Aufforderung. Standard ist **kein Effekt**. Ein Effekt kommt nur, wenn er eine vom Nutzer ausgelöste Zustandsänderung erklärt. Projektregeln gehen vor (evently ADR-009, 068 CLAUDE.md, Steve). Umsetzung und Feinschliff: `emil-design-eng`, `apple-design`, `review-animations`; Namen finden: `animation-vocabulary`.

## Grundsätze

- **Häufig Genutztes nicht animieren**: Befehlsleiste, Menüs, Tastenkürzel sofort.
- **Fitts**: oft gebrauchte Ziele groß und nah.
- **Hick**: weniger Auswahl, schnellere Entscheidung. Menüs kürzen.
- **Doherty**: Antwort in unter 400 ms (optimistisch anzeigen, Ladezustand). Das ist eine Antwortzeit, keine Animationsdauer.
- **Jakob**: Bekanntes Muster nehmen (Filter, Kalender, Warenkorb), Eigenes nur in der Gestaltung.
- **Miller**: lange Listen in kleine Gruppen teilen.
- **Peak-End**: Der letzte Schritt bleibt hängen. Bestätigung nach Buchung oder Bewerbung sorgfältig gestalten, dort darf ein Effekt sein.
- **Verlauf**: schnell los, weich aus (ease-out) beim Erscheinen. Gestaffelt höchstens 5 Elemente mit 30 bis 60 ms Abstand, nie auf langen Listen.

## Erlaubt mit Auflage

| Effekt | Auflage |
|---|---|
| Pulse to confirm (Erfolg kurz pulsieren) | einmal, nie als Schleife, Text bleibt („Gespeichert“) |
| Shared-Layout-Expand (dasselbe Element wächst) | nur `transform` bzw. View Transitions |
| Fokus stagen (Rest abdunkeln) | nur bei Dialogen: `<dialog>`, Fokusfalle, Escape, Kontrast |
| Checkmark draw | zusätzlich Text, nicht nur das Zeichen |
| Delete collapse (Zeile klappt zu) | Fokus danach setzen, Rückgängig anbieten |
| Toast-Stack | `role=status`, nicht für Fehler mit Handlungsbedarf, nicht zu schnell weg |
| Drag-Lift (Karte hebt sich) | Schatten ohne Glow, Alternative ohne Ziehen (WCAG 2.5.7) |
| Swipe-Actions | sichtbarer Knopf als Alternative (WCAG 2.5.1) |
| Rubber-band an Kanten | nur an echten Grenzen, lieber nativ |
| Dark-mode wipe | nur nutzerausgelöst, bei reduzierter Bewegung sofort |
| Zahlen-Odometer | nur echte Werte von alt nach neu; Hochzählen beim Laden nur wo das Projekt es will (Steve); Endwert im DOM |
| Icon-Crossfade mit Blur | nur wo Icons erlaubt sind (evently: keine Symbole) |
| Masken-Reveal | nie scrollgesteuert, Inhalt ohne JS sichtbar |
| Carousel depth | Pause, Tastatur, kein Autoplay, Tiefe bei reduzierter Bewegung aus |
| Avatar-Fan-out | nur mit echten Fotos |
| Spinner wird Haken | Knopf behält die Breite, Ergebnis zusätzlich als Text, Fehler ebenso sichtbar |
| Halten zum Bestätigen (Balken füllt sich) | nur für Folgenschweres, Tastatur und Screenreader brauchen einen normalen Weg (WCAG 2.5.1) |
| Wischen zum Bestätigen | wie Halten: immer auch ein Knopf |
| Wackeln bei falscher Eingabe | einmal, kurz, Fehlertext bleibt stehen, bei reduzierter Bewegung nur Text |
| „Kopiert“ kurz anzeigen | etwa 1 bis 2 s, Ansage über Live-Region |
| Gesperrter Knopf nennt den Grund | Grund als sichtbarer Text oder `aria-describedby`, nicht nur Tooltip |
| Plus öffnet wenige Aktionen | höchstens drei, mit Text, Escape schließt, Fokus zurück |
| Federnder Schalter | echter Schalter (`role=switch`), Zustand auch ohne Bewegung erkennbar |
| Reiter-Markierung gleitet zum neuen Reiter | ein Element, das wandert; der aktive Reiter bleibt ohne Bewegung erkennbar (`aria-selected`) |
| Schritt kommt aus der Laufrichtung | Weiter von rechts, Zurück von links, höchstens 2 rem Weg, bei reduzierter Bewegung nur überblenden |
| Nachbarn weichen beim Ziehen aus | freie Lücke zeigt das Ziel, Alternative ohne Ziehen (Hoch/Runter-Knopf) |
| Umsortieren gleitet | nur bei kurzen Listen und wenn der Nutzer sortiert; der Fokus bleibt am Element |
| Rückgängig an derselben Stelle | Zeile kommt genau dort zurück, wo sie war, und bekommt den Fokus |
| Herz mit Pop (und Vibration) | Pop klein, Vibration nur wo das Gerät es kann und nie als einzige Rückmeldung |

## Glas (Titus 21.12.2026: nicht mehr pauschal verboten)

Glas ist erlaubt, wenn es etwas zeigt: Dahinter liegt wirklich ein Foto, ein Video oder Inhalt, der durchscrollt. Ältere Zeilen „kein Glas“ in Projektregeln (evently ADR-009, Rheinlich, Zeche) heißen seitdem „kein Deko-Glas“. 068 bleibt, wie es ist.

- **Passt:** fester Kopf oder Leiste über scrollendem Inhalt, Bedienelemente auf Foto oder Video, ein Dialog über einer Karte.
- **KI-Muster, nicht bauen:** Glas auf jeder Karte, Glas vor einfarbiger Fläche, Glas auf Glas, bunte Farbkleckse nur als Hintergrund fürs Glas, Leuchtrand, Regenbogenkante.
- Höchstens eine Glasebene je Ansicht. Formulare, Tabellen und lange Texte stehen auf fester Fläche.
- Kontrast 4,5:1 auch über der hellsten und dunkelsten Stelle dahinter, notfalls die Tönung dichter machen.
- Feste Farbe als Rückfall ohne `backdrop-filter` und bei `prefers-reduced-transparency`. Blur klein halten und nicht animieren, am Handy prüfen.

## Feinschliff in CSS (Titus 27.12.2026: „immer beachten“)

Gilt für jede Oberfläche, die neu gebaut oder angefasst wird. Farben weiter über die Farbrollen des Projekts.

1. **Ecken ineinander**: Innenradius = Außenradius minus Innenabstand (24 außen, 8 Abstand, 16 innen), nie unter 0.
2. **Rahmen halbtransparent** statt fester Farbe, dann passt er auf jeden Untergrund.
3. **Farbstufen in OKLCH** ableiten, nicht in HSL: gleiche Helligkeit sieht auch gleich hell aus. Kontrast trotzdem messen.
4. **Verlauf**, falls das Projekt einen erlaubt, mit `in oklab` oder `in oklch`, sonst wird die Mitte grau.
5. **Icon-Strichstärke** passt zum Schriftgewicht daneben.
6. **Wischbare Reihe** am Rand mit `mask-image` ausblenden, nur auf der Seite, auf der es weitergeht.
7. **Icon-Wechsel** weich überblenden (Tabelle oben, Icon-Crossfade).
8. **Dunkle Ansicht**: höhere Ebenen werden heller, Schatten trägt dort kaum.
9. **Volle Höhe** nie mit nacktem `100vh`: `svh` für Startbilder (springt nicht), `dvh` für Dialoge und App-Ansichten.
10. **Produktfoto mit weißem Grund** auf heller Fläche mit `mix-blend-mode: multiply`; auf dunkler Fläche freistellen.

## Kennen, nicht bauen

Mauslicht auf Karten (Glow), magnetische Knöpfe und Beschriftung erst beim Hover (am Handy unsichtbar), Ladebildschirm oder Logo-Intro vor dem Inhalt, Glass shatter, Flashlight mode (versteckt Inhalt), Follow text, Photo trail, Pond ripple, Text-Decode (Screenreader liest Zeichensalat), Sunset scroll (Verlauf, Kontrast wandert), Pour scroll (Inhalt erst beim Scrollen), Book flip, Silk page.

## Leitplanken

1. Inhalt ist in Ruhe sichtbar, ohne JS und ohne Scrollen. Kein Scroll-Jacking.
2. Jeder Effekt hat einen Rückfall für `prefers-reduced-motion`; wo das Projekt es verlangt, zusätzlich einen Schalter.
3. Nur `transform` und `opacity`, kein großflächiger Blur. 120 bis 300 ms, blockiert nie die Eingabe. **Mitten drin umkehrbar**: Wer während der Bewegung zurücktippt, startet vom jetzigen Stand, nicht vom Anfang (CSS-Transition statt Keyframes, WAAPI `reverse()` oder Feder).
4. Keine Endlosschleifen; was länger als 5 s läuft, braucht Pause. Kein Blitzen.
5. Nichts nur mit Maus. Gesten brauchen eine sichtbare Alternative für Tastatur und Touch.
6. Screenreader: echter Text im DOM, Toasts über Live-Region, Fokus nach Löschen und Aufklappen setzen.
7. Glas nur nach dem Abschnitt „Glas“, kein Glow, kein Verlauf, keine Deko-Icons, nur echte Zahlen.
8. Keine neue Bibliothek ohne Rückfrage (Automatisierung: Lizenzprüfung). Keinen Code aus Reels kopieren.
9. Prüfen: axe, Playwright mit `reducedMotion: 'reduce'`, ein Bild ohne JS, `ui-pruefer`.

Quelle: Reels, die Titus am 20.12.2026 geschickt hat (Knopf-Rückmeldungen aus einem weiteren Reel am selben Tag, vier Grundsätze aus zwei Reels vom 20. und 21.12., Feinschliff in CSS aus einem Reel vom 27.12., 13 Mikroanimationen aus einem Reel vom 30.12.), eingeordnet mit Zweitprüfung. Namen aus Reels sind keine festen Fachbegriffe.
