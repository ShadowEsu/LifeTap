# Arize Phoenix — LLM Observability

LifeTap traces every AI safety-summary call through **Arize Phoenix**.

## What gets traced

- OpenAI chat completions in `api/ai_summary.py`
- Prompt + response for "What to expect" summaries
- Works with The Token Company compression wrapper

## Quick demo (local)

**Terminal 1 — Phoenix UI:**
```bash
bash scripts/start_phoenix.sh
# Open http://localhost:6006
```

**Terminal 2 — LifeTap API:**
```bash
# In .env:
PHOENIX_COLLECTOR_ENDPOINT=http://127.0.0.1:6006/v1/traces
PHOENIX_PROJECT_NAME=lifetap

pip install -r api/requirements.txt
uvicorn api.server:app --reload --port 8000
```

**Terminal 3 — trigger a trace:**
```bash
curl -X POST http://localhost:8000/api/safety-summary \
  -H "Content-Type: application/json" \
  -d '{
    "label": "Berkeley, CA",
    "crime_score": 42,
    "crime_label": "Average urban area",
    "disasters": [],
    "news": [{"title": "Campus safety walk", "source": "Daily Cal"}],
    "panic_probability": 38
  }'
```

Refresh Phoenix UI — you'll see the trace under project **lifetap**.

## Arize Cloud

Set in `.env`:
```env
PHOENIX_API_KEY=your_phoenix_api_key
PHOENIX_COLLECTOR_ENDPOINT=https://app.phoenix.arize.com/s/<space>/v1/traces
PHOENIX_PROJECT_NAME=lifetap
```

## Verify

```bash
curl http://localhost:8000/health
# "arize_phoenix": true
```

## Files

| File | Role |
|------|------|
| `api/arize_tracing.py` | Registers Phoenix OTEL + OpenAI instrumentor |
| `api/ai_summary.py` | Traced OpenAI calls |
| `api/server.py` | Starts tracing on startup |
