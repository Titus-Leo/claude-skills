#!/usr/bin/env bash
# Nachbau-Schleife mit Mensch: Datei kopieren, Schritte unten anpassen, ausführen.
# Der Agent startet das Skript, Titus folgt den Anweisungen im Terminal.
#   schritt "<Anweisung>"       zeigt die Anweisung, wartet auf Enter
#   erfasse VAR "<Frage>"       zeigt die Frage, liest die Antwort in VAR
# Am Ende stehen die Antworten als KEY=VALUE für den Agenten.
# Nur Beobachtungen erfassen; Anmelden bleibt ein `schritt`, Passwörter nie erfassen.

set -euo pipefail

schritt() {
  printf '\n>>> %s\n' "$1"
  read -r -p "    [Enter, wenn erledigt] " _
}

erfasse() {
  local var="$1" frage="$2" antwort
  printf '\n>>> %s\n' "$frage"
  read -r -p "    > " antwort
  printf -v "$var" '%s' "$antwort"
}

# --- ab hier anpassen ---------------------------------------------------

schritt "Öffne die App unter http://localhost:3000 und melde dich an."

erfasse FEHLER "Klicke auf „Export“. Kam eine Fehlermeldung? (j/n)"

erfasse MELDUNG "Füge die Fehlermeldung ein (oder „keine“):"

# --- bis hier anpassen --------------------------------------------------

printf '\n--- Erfasst ---\n'
printf 'FEHLER=%s\n' "$FEHLER"
printf 'MELDUNG=%s\n' "$MELDUNG"
