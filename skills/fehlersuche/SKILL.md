---
name: fehlersuche
description: "Fehlersuche bei schwierigen Bugs und Leistungseinbrüchen: erst eine Prüfschleife, die rot wird, dann Hypothesen, dann Fix mit Regressionstest. Trigger: /fehlersuche, \"debug das\", \"warum geht das nicht\", \"Fehler finden\", etwas ist kaputt, wirft, schlägt fehl oder ist langsam."
---

# /fehlersuche

Vorgehen für harte Bugs. Eine Phase nur mit Begründung überspringen.

Vorher lesen, falls vorhanden: `GLOSSARY.md`, ADRs im betroffenen Bereich, `arbeitsstand.md`. Bei Architekturfragen zuerst `graphify-out/` abfragen.

Projektregeln haben Vorrang, vor allem zu Testläufen (z. B. Steve: keine vollen Testläufe auf Titus' Windows-PC, nur einzelne, vorher gelesene Testdateien) und zu Echtdaten (nie in Tests, Logs oder Ausgaben).

## Schwärzen

Befehle, Ausgaben und Mitschnitte zeigen, aber **jedes Geheimnis vorher durch `<GESCHWÄRZT>` ersetzen**. Schleifen über Umgebungsvariablen bauen, damit Zugangsdaten nie im gezeigten Text stehen. Aus Mitschnitten nur die Zeilen zitieren, die das Signal tragen (Auth-Header weglassen).

## Phase 1: Prüfschleife bauen

**Das ist der Kern.** Mit einem engen Bestanden/Durchgefallen-Signal, das auf *diesen* Bug rot wird, findet sich die Ursache fast mechanisch. Ohne so ein Signal hilft kein Code-Lesen. Hier unverhältnismäßig viel Mühe investieren.

Wege, ungefähr in dieser Reihenfolge:

1. **Fehlschlagender Test** an der Stelle, die den Bug erreicht (Unit, Integration, E2E).
2. **curl/HTTP-Skript** gegen einen laufenden Dev-Server.
3. **CLI-Aufruf** mit fester Eingabe, Ausgabe gegen eine bekannte gute Fassung vergleichen.
4. **Headless-Browser-Skript** (Playwright, Skill playwright-cli), das auf DOM, Konsole oder Netz prüft.
5. **Mitschnitt abspielen**: echte Anfrage, Nutzlast oder Ereignisliste (synthetisch oder geschwärzt) speichern und isoliert durch den Codepfad schicken.
6. **Wegwerf-Gerüst**: kleinster Teil des Systems (ein Dienst, Abhängigkeiten gemockt), der den Pfad mit einem Aufruf trifft.
7. **Zufalls-/Fuzz-Schleife** bei „manchmal falsch“: 1000 zufällige Eingaben, nach dem Fehlerbild suchen.
8. **Bisektion**: trat der Fehler zwischen zwei bekannten Ständen auf, „Stand X bauen, prüfen“ automatisieren und `git bisect run` nutzen.
9. **Differenz-Schleife**: dieselbe Eingabe durch alte und neue Fassung (oder zwei Konfigurationen), Ausgaben vergleichen.
10. **Mensch in der Schleife**: nur als letztes Mittel. Muss Titus klicken, ihn mit `scripts/hitl-loop.template.sh` führen, damit die Schleife strukturiert bleibt.

### Schleife schärfen

- Schneller: Aufbau zwischenspeichern, Unnötiges überspringen, Testumfang eng halten.
- Schärferes Signal: auf das konkrete Symptom prüfen, nicht auf „stürzt nicht ab“.
- Deterministischer: Zeit festsetzen, Zufall seeden, Dateisystem isolieren, Netz einfrieren.

Eine wackelige 30-Sekunden-Schleife ist kaum besser als keine; eine deterministische 2-Sekunden-Schleife ist das Ziel.

### Nicht deterministische Bugs

Ziel ist eine **höhere Trefferquote**, nicht ein sauberer Nachbau: Auslöser 100× wiederholen, parallelisieren, Last erhöhen, Zeitfenster verengen. Bei 50 % lässt sich suchen, bei 1 % nicht.

### Wenn keine Schleife möglich ist

Ausdrücklich sagen und auflisten, was versucht wurde. Dann gezielt um eines bitten: Zugang zur Umgebung, die den Fehler zeigt, einen geschwärzten Mitschnitt (HAR, Log, Bildschirmaufnahme mit Zeitstempeln) oder die Erlaubnis für vorübergehende Messpunkte im Betrieb. **Ohne Schleife keine Hypothesen.**

### Fertig, wenn

Es gibt **einen Befehl**, schon mindestens einmal ausgeführt (Aufruf und geschwärzte Ausgabe zeigen), der:

- [ ] **rot werden kann**: den echten Codepfad treibt und auf das genaue Symptom prüft;
- [ ] **deterministisch** ist (bei wackeligen Bugs: feste, hohe Trefferquote);
- [ ] **schnell** ist (Sekunden, nicht Minuten);
- [ ] **ohne Mensch** läuft (Ausnahme: das HITL-Skript).

Wer ohne diesen Befehl Code liest, um eine Theorie zu bauen: **anhalten.** Genau das verhindert diese Phase.

## Phase 2: Nachbauen und verkleinern

Schleife laufen lassen, rot sehen. Prüfen:

- [ ] Es ist der Fehler, den Titus beschrieben hat, nicht ein anderer in der Nähe. Falscher Bug, falscher Fix.
- [ ] Er tritt wiederholt auf (oder mit ausreichender Quote).
- [ ] Das genaue Symptom (Meldung, falsche Ausgabe, Zeit) ist festgehalten.

Dann **verkleinern**: Eingaben, Aufrufer, Konfiguration, Daten und Schritte **einzeln** streichen, nach jedem Schnitt neu laufen lassen. Fertig, wenn jedes übrige Element tragend ist: Fehlt eines, wird die Schleife grün.

## Phase 3: Hypothesen

**3 bis 5 gerankte Hypothesen** aufschreiben, bevor eine getestet wird. Jede muss widerlegbar sein:

> „Wenn X die Ursache ist, verschwindet der Fehler, sobald Y geändert wird, und wird schlimmer, sobald Z geändert wird.“

Ohne Vorhersage ist es ein Bauchgefühl: schärfen oder streichen. Die Liste kurz im Verlauf zeigen, aber **nicht auf Antwort warten**; Titus will möglichst keine Fragen. Selbst nach eigenem Ranking weitermachen.

## Phase 4: Messen

Jeder Messpunkt gehört zu einer Vorhersage aus Phase 3. **Immer nur eine Größe ändern.**

1. Debugger/REPL, wenn verfügbar. Ein Haltepunkt schlägt zehn Logs.
2. Gezielte Logs an den Grenzen, die Hypothesen unterscheiden.
3. Nie „alles loggen und greppen“.

Jedes Debug-Log mit eindeutigem Präfix markieren, z. B. `[DEBUG-a4f2]`; das Aufräumen ist dann ein `grep`.

**Leistungsprobleme:** Logs helfen selten. Erst eine Basismessung (Zeitmessung, Profiler, Query-Plan), dann bisektieren. Erst messen, dann fixen.

## Phase 5: Fix und Regressionstest

Den Regressionstest **vor dem Fix** schreiben, aber nur an einer **passenden Stelle**: einer, die das echte Fehlermuster so trifft, wie es beim Aufrufer auftritt. Ist die einzige verfügbare Stelle zu flach (Test mit einem Aufrufer, obwohl der Bug mehrere braucht), gibt ein Test dort falsche Sicherheit. **Fehlt eine passende Stelle, ist das selbst ein Befund**: festhalten, die Architektur verhindert, den Bug abzusichern.

Mit passender Stelle:

1. Verkleinerten Nachbau zum fehlschlagenden Test machen.
2. Rot sehen. Wurde rot durch Ändern von Code oder Testdaten erzwungen, gegen eine unveränderte Kopie `diff`en, bevor man dem traut.
3. Fix einbauen.
4. Grün sehen.
5. Schleife aus Phase 1 gegen das ursprüngliche (unverkleinerte) Szenario laufen lassen.

## Phase 6: Aufräumen

Vor „fertig“:

- [ ] Ursprünglicher Nachbau schlägt nicht mehr an (Schleife aus Phase 1).
- [ ] Regressionstest grün (oder fehlende Stelle dokumentiert).
- [ ] Alle `[DEBUG-…]`-Messpunkte entfernt (`grep` auf das Präfix).
- [ ] Wegwerf-Prototypen gelöscht oder klar als Debug abgelegt.
- [ ] Die zutreffende Hypothese steht im Commit- oder PR-Text, damit die nächste Fehlersuche davon lernt.
- [ ] Vor dem Commit `/pruefung`.

---
Angepasst nach `diagnosing-bugs` aus github.com/mattpocock/skills (Stand 8497ce4, MIT, siehe LICENSE).
