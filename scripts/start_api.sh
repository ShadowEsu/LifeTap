#!/usr/bin/env bash
# Start LifeTap API (uses python3.11 — gemini-2.5-flash-lite)
set -e
cd "$(dirname "$0")/.."
export PYTHONPATH=.

if [ -f .env ]; then
  set -a
  # shellcheck disable=SC1091
  source .env
  set +a
fi

PY=python3.11
if ! command -v "$PY" >/dev/null 2>&1; then
  PY=python3
fi

"$PY" -m pip install -q httpx python-dotenv fastapi uvicorn feedparser 2>/dev/null || true
exec "$PY" -m uvicorn api.server:app --host 127.0.0.1 --port 8000 --reload
