# Plugins (Benutzerebene, gelten in allen Repos)

Marketplaces:
- `titus-mods` – dieses Repo (`.claude-plugin/marketplace.json`, Mods unter `mods/`)
- `ponytail` – `DietrichGebert/ponytail`
- `openai-codex` – `openai/codex-plugin-cc` (offiziell von OpenAI)
- `claude-video` – `bradautomates/claude-video`

Eigene Mods (`mods/`):
- `planung-teuer@titus-mods` – starkes Modell plant, günstiges setzt um
- `kosten-qualitaet@titus-mods` – günstig bauen, stark prüfen
- `github-minuten@titus-mods` – Pushes/Merges bündeln, CI sparen
- `uebergabe-mod@titus-mods` – Leiste ab drei geänderten Dateien: „Übergabe“ startet /uebergabe

Fremd:
- `ponytail@ponytail` – knapper Code, Band mit Kosten/Tokens
- `codex@openai-codex` – Codex aus Claude Code: `/codex:review`, `/codex:adversarial-review`, `/codex:rescue` (Zweitmeinung, läuft über das ChatGPT-Abo). Braucht `npm i -g @openai/codex` und `codex login`; Login nur lokal. Nur Code und C0/C1-Inhalte (kein DPA im Plus-Abo), ChatGPT-Training aus. Seit 03.12.2026.
- `watch@claude-video` – `/watch`: Video-Link oder Datei → Standbilder mit Zeitstempel + Transkript (MIT, geprüft 13.12.2026). Nur `WATCH_ENGINE=local` und `WATCH_WHISPER_BACKEND=none` (setzt `setup.sh` in `~/.config/watch/.env`; ohne Untertitel gibt es dann nur Bilder, kein Transkript), keinen `GEMINI_API_KEY` eintragen: sonst geht das ganze Video an Google. Braucht ffmpeg, yt-dlp (für YouTube zusätzlich Deno), Python ≥ 3.10. Kein Auto-Update (Fremd-Marktplatz).

Geprüft, nicht installiert:
- `unslop-anything` (npm, MIT): nur der statische Prüfer ist übernommen, als Skill `ui-pruefer` (Kopie mit Prüfsumme). Installer und Hook nicht, nie `npx unslop-anything` (20.12.2026).
- `pierridotite/mobile-agent-testers` (MIT, Claude-Code-Plugin): 20 Agenten testen eine Handy-App auf Emulatoren in GitHub Actions. Erst sinnvoll, wenn es eine echte App gibt (um8/Capacitor). Kosten: auf privaten Repos zählen macOS-Minuten zehnfach, je Telefon etwa 0,14–0,50 $ Modell; Claude-Token als GitHub-Secret nötig. Für Websites gibt es `web-agent-testers` vom selben Autor (ungeprüft) (20.12.2026).
- `marmbiz/humanizer-de` (MIT, Musterkatalog CC BY-SA 4.0, 262 Sterne): bester gefundener deutscher Skill gegen KI-Ton, kein Netzaufruf in den Skripten gefunden. Nicht als Ganzes übernommen (118 KB Musterkatalog, 19 Skripte), die fehlenden Regeln stehen in `unslop`. `blader/humanizer` ist das englische Original (nur englische Texte) (01.01.2027).

Konto-Plugins (claude.ai-Katalog, gelten lokal und in der Cloud, nichts zu kopieren):
- `github` (offizieller GitHub-MCP), `searchfit-seo`, `marketing`, `design`, `figma`, `anthropic-skills`

Nur lokal (Desktop-PC, nicht Cloud):
- `voicestudio` MCP – lokale TTS/Klonen (debpalash/VoiceStudio, AGPL), App muss laufen: `claude mcp add --transport http --scope user voicestudio http://localhost:3900/mcp/`

Hinweis: Die Mods lagen zuerst im Repo `titus-leo/automatisierung` (`tools/claude-mods/`, Marktplatz `steve-mods`).
Seit 31.10.2026 ist dieses Repo die Quelle; die Kopie dort ist nur noch Referenz.
