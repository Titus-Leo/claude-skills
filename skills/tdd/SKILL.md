---
name: tdd
description: "Testgetriebene Entwicklung (rot, dann grün) mit Tests, die sich lohnen: Verhalten über öffentliche Schnittstellen, keine Implementierungs-Tests. Trigger: /tdd, \"test first\", \"erst den Test\", \"red-green\", Feature oder Bugfix testgetrieben bauen, Integrationstests schreiben."
---

# /tdd

TDD ist die Schleife rot → grün. Dieser Skill sorgt dafür, dass dabei Tests entstehen, die man behalten will. Jeder Abschnitt gilt in jeder Runde, nicht erst hinterher.

Vorher lesen, falls vorhanden: `GLOSSARY.md` (Testnamen in der Fachsprache des Projekts), ADRs im betroffenen Bereich. Projektregeln zu Testläufen haben Vorrang (z. B. Steve: keine vollen Läufe auf Titus' Windows-PC, Datenbanktests gegen PostgreSQL, synthetische Daten). Geld immer in Cent, Test zuerst, auch für Gleichzeitigkeit.

## Was ein guter Test ist

Tests prüfen **Verhalten über öffentliche Schnittstellen**, nicht Interna. Der Code darf sich komplett ändern, der Test nicht. Ein guter Test liest sich wie eine Anforderung („Kunde kann mit gültigem Warenkorb bestellen“) und übersteht Umbauten, weil ihn die innere Struktur nicht kümmert.

Beispiele: [tests.md](tests.md). Wann mocken: [mocking.md](mocking.md).

## Nahtstellen: wo Tests hingehören

Eine **Nahtstelle** ist die öffentliche Grenze, an der man Verhalten beobachtet, ohne hineinzugreifen. Tests leben an Nahtstellen, nie an Interna.

Vor dem ersten Test die Nahtstellen kurz aufschreiben, je mit einer Zeile, was der Test dort fängt und was nicht. **Selbst festlegen und im Verlauf nennen, nicht auf Bestätigung warten** (Titus will möglichst keine Fragen). Aufwand auf kritische Pfade und schwierige Logik lenken (Geld, Rechte, Mandantentrennung, Fristen), nicht auf jeden Randfall.

## Fehlmuster

- **An die Implementierung gekoppelt**: mockt eigene Bausteine, testet private Methoden oder prüft über einen Seitenkanal (Datenbank abfragen statt Schnittstelle nutzen). Erkennbar daran, dass der Test beim Umbau bricht, obwohl sich das Verhalten nicht ändert.
- **Tautologisch**: die Erwartung wird so berechnet wie im Code (`expect(add(a, b)).toBe(a + b)`), der Test kann also nie widersprechen. Erwartungswerte kommen aus einer unabhängigen Quelle: feste bekannte Werte, durchgerechnetes Beispiel, Spezifikation.
- **Mock-Drift**: ein Mock an der Systemgrenze liefert, wirft oder schreibt etwas, das die echte Abhängigkeit nie täte. Verhalten des Mocks aus einer unabhängigen Quelle nehmen: mitgeschnittene Antwort, Doku oder Typen der Abhängigkeit, Vertragstest.
- **Horizontal schneiden**: erst alle Tests, dann die ganze Implementierung. Solche Tests prüfen ausgedachtes Verhalten. Stattdessen **vertikal**: ein Test, eine Implementierung, nächste Runde; jede Runde lernt aus der vorigen.

## Regeln der Schleife

- **Rot vor grün.** Erst der fehlschlagende Test, dann nur so viel Code, dass er besteht. Keine künftigen Tests vorwegnehmen, keine spekulativen Funktionen.
- **Eine Scheibe pro Runde.** Eine Nahtstelle, ein Test, eine minimale Implementierung.
- **Aufräumen gehört nicht in die Schleife**, sondern in die Prüfung danach (`/code-review`, `/simplify`, `/pruefung`).

---
Angepasst nach `tdd` aus github.com/mattpocock/skills (Stand 8497ce4, MIT, siehe LICENSE).
