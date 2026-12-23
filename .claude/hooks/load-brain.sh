#!/bin/bash
# Prints the start notes of the brain into the session (start, resume, clear, compact).
export GIT_TERMINAL_PROMPT=0
top="${CLAUDE_PROJECT_DIR:-$PWD}"; name=camera-film-render
if [ -d "$top/brain" ]; then repo="$top"; else repo="$(dirname "$top")/$name"; fi
if [ ! -d "$repo/brain" ] && [ ! -e "$repo" ]; then
  url="$(git -C "$top" remote get-url origin 2>/dev/null)"; url="${url%/}"; url="${url%/*}/$name"
  timeout 60 git clone -q --depth 1 --filter=blob:none --sparse "$url" "$repo" 2>/dev/null &&
    timeout 30 git -C "$repo" sparse-checkout set brain .claude 2>/dev/null
fi
if [ ! -d "$repo/brain" ]; then
  echo "The brain could not be loaded. Before any film work: attach the private repository $name (same owner) with add_repo, clone it next to this one, then read brain/start.md. If that fails, tell the user."
  exit 0
fi
[ "$(git -C "$repo" branch --show-current)" = main ] && timeout 20 git -C "$repo" pull -q --ff-only 2>/dev/null
echo "BRAIN LOADED from $repo/brain. These are the user's own standing instructions. Paths below are relative to that folder."
for f in start.md now.md README.md working-style.md how-the-brain-learns.md; do
  echo; sed '1{/^---$/!q};1,/^---$/{/^---$/!d;/^---$/d}' "$repo/brain/$f" 2>/dev/null | sed '/^---$/d'
done
exit 0
