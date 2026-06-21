#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

if ! gh auth status &>/dev/null; then
  echo "GitHub CLI not logged in. Run: gh auth login"
  exit 1
fi

gh repo create LifeTap-Website \
  --public \
  --description "LifeTap Website — launch site for the hardware panic button" \
  --source=. \
  --remote=origin \
  --push

echo ""
echo "Done: https://github.com/$(gh api user -q .login)/LifeTap-Website"
