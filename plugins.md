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

Konto-Plugins (claude.ai-Katalog, gelten lokal und in der Cloud, nichts zu kopieren):
- `github` (offizieller GitHub-MCP), `searchfit-seo`, `marketing`, `design`, `figma`, `anthropic-skills`

Nur lokal (Desktop-PC, nicht Cloud):
- `voicestudio` MCP – lokale TTS/Klonen (debpalash/VoiceStudio, AGPL), App muss laufen: `claude mcp add --transport http --scope user voicestudio http://localhost:3900/mcp/`

Hinweis: Die Mods lagen zuerst im Repo `titus-leo/automatisierung` (`tools/claude-mods/`, Marktplatz `steve-mods`).
Seit 31.10.2026 ist dieses Repo die Quelle; die Kopie dort ist nur noch Referenz.
