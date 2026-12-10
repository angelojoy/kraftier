#!/usr/bin/env bash
# Kraftier installer. Safe to run more than once.
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLAUDE_DIR="$HOME/.claude"
RULES_LINE="@$REPO/rules/rules.md"

case "$REPO" in
  *" "*) echo "⚠  The folder path has a space in it: $REPO"
         echo "   Move Kraftier somewhere without spaces (e.g. ~/kraftier) and run again."; exit 1 ;;
esac

mkdir -p "$CLAUDE_DIR/skills"

# 1. Connect the /kraftier command
SKILL="$CLAUDE_DIR/skills/kraftier"
if [ -e "$SKILL" ] && [ ! -L "$SKILL" ]; then
  mv "$SKILL" "$SKILL.backup-$(date +%Y%m%d%H%M%S)"
  echo "•  Backed up your old kraftier skill folder."
fi
ln -sfn "$REPO/kraftier" "$SKILL"
echo "✓  /kraftier command connected."

# 2. Add the rules to ~/.claude/CLAUDE.md
CM="$CLAUDE_DIR/CLAUDE.md"
if [ ! -f "$CM" ]; then
  { cat "$REPO/rules/about-me.example.md"; printf '\n# Kraftier rules\n%s\n' "$RULES_LINE"; } > "$CM"
  echo "✓  Created ~/.claude/CLAUDE.md. Fill in the 'About me' part."
elif grep -qF "$RULES_LINE" "$CM"; then
  echo "✓  Rules already linked in ~/.claude/CLAUDE.md."
else
  cp "$CM" "$CM.backup-$(date +%Y%m%d%H%M%S)"
  printf '\n# Kraftier rules\n%s\n' "$RULES_LINE" >> "$CM"
  echo "✓  Added rules to ~/.claude/CLAUDE.md (old version backed up)."
fi

cat <<'MSG'

Done! Next:
  1. Fill in "About me" in ~/.claude/CLAUDE.md
  2. Optional: add the MCP servers listed in tools/README.md
  3. Open any project in Claude Code and type:  /kraftier status
MSG
