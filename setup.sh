#!/usr/bin/env bash
# Richtet Claude (lokal oder Cloud-Umgebung) ein: Skills, Mods, Plugins, globale CLAUDE.md.
# Cloud-Setup-Skript:  git clone https://github.com/Titus-Leo/claude-skills.git && bash claude-skills/setup.sh
# (privates Repo: die Umgebung braucht GitHub-Zugriff; gh-CLI zusätzlich GITHUB_TOKEN als Secret)
set -u
add() { npx -y skills add "$@" -g -y || echo "WARN: $* fehlgeschlagen"; }

SRC="$(cd "$(dirname "${BASH_SOURCE[0]:-$0}")" 2>/dev/null && pwd)"
if [ ! -d "$SRC/skills" ]; then
  SRC="$(mktemp -d)"; git clone --depth 1 https://github.com/Titus-Leo/claude-skills.git "$SRC" || exit 0
fi
mkdir -p ~/.claude/skills
cp -r "$SRC"/skills/. ~/.claude/skills/
cp "$SRC/CLAUDE.md" ~/.claude/CLAUDE.md

# Marketplace aus einer dauerhaften Kopie: ein Klon unter /tmp verschwindet beim Neustart (Server-Container), die Mods fielen dann aus
MODS="$HOME/.claude/titus-mods"
if [ "$SRC" != "$MODS" ]; then rm -rf "$MODS"; mkdir -p "$MODS"; cp -r "$SRC/.claude-plugin" "$SRC/mods" "$MODS/"; fi
claude plugin marketplace remove titus-mods >/dev/null 2>&1
claude plugin marketplace add "$MODS" || echo "WARN: marketplace titus-mods"
claude plugin marketplace add DietrichGebert/ponytail || echo "WARN: marketplace ponytail"
claude plugin marketplace add openai/codex-plugin-cc || echo "WARN: marketplace openai-codex"
claude plugin marketplace add bradautomates/claude-video || echo "WARN: marketplace claude-video"
for p in planung-teuer@titus-mods kosten-qualitaet@titus-mods github-minuten@titus-mods uebergabe-mod@titus-mods ponytail@ponytail codex@openai-codex watch@claude-video; do
  claude plugin install "$p" --scope user || echo "WARN: $p fehlgeschlagen"
done

# /watch nur lokal: mit Gemini-Schlüssel ginge das ganze Video an Google (Gratis-Stufe darf trainieren)
mkdir -p ~/.config/watch
# Backend none: sonst nimmt /watch Groq-/OpenAI-Schlüssel auch aus einer .env im Arbeitsordner und schickt Audio raus
for kv in WATCH_ENGINE=local WATCH_WHISPER_BACKEND=none; do
  grep -q "^${kv%%=*}=" ~/.config/watch/.env 2>/dev/null || echo "$kv" >> ~/.config/watch/.env
done
chmod 600 ~/.config/watch/.env

# Codex-CLI für das Codex-Plugin; Login (ChatGPT-Konto) nur lokal per `codex login`, nie auth.json in die Cloud
# Ohne Schreibrecht auf das globale npm (Server-Container, uid 10080) überspringen: dort sperrt der Filter OpenAI ohnehin
if [ -w "$(npm prefix -g 2>/dev/null)/lib/node_modules" ]; then npm install -g @openai/codex || echo "WARN: codex-cli"
else echo "INFO: codex-cli übersprungen (npm global nicht beschreibbar)"; fi

# Fremd-Skills in aktueller Upstream-Version
add Leonxlnx/taste-skill --skill design-taste-frontend
add vercel-labs/agent-skills --skill web-design-guidelines
add microsoft/playwright-cli --skill playwright-cli
add nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max
add img2threejs/img2threejs
add remotion-dev/skills
add https://github.com/cloudflare/security-audit-skill --skill security-audit
add Jakeschincariol/instagram-agent-skill

# Agent-Reach (YouTube-Transkripte, GitHub, Reddit, X …); nie von PyPI, dort liegt ein fremdes Paket
export PATH="$HOME/.local/bin:$PATH"
if ! curl -fsS --max-time 5 -o /dev/null https://pypi.org/simple/ 2>/dev/null; then echo "INFO: agent-reach übersprungen (pypi.org nicht erreichbar)"; exit 0; fi
command -v uv >/dev/null || pip install --user uv
uv tool install https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip && agent-reach setup || echo "WARN: agent-reach"
