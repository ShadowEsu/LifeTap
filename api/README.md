# LifeTap API

Backend for the mobile app: emergency SMS + AI safety summaries.

## Setup

```bash
pip install -r api/requirements.txt
cp ../.env.example ../.env
```

Add to `.env`:

```env
# Twilio
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=
EMERGENCY_CONTACTS=

# AI summaries (The Token Company + OpenAI)
OPENAI_API_KEY=
TTC_API_KEY=
OPENAI_MODEL=gpt-4o-mini
```

## Run

```bash
# from repo root
uvicorn api.server:app --reload --host 0.0.0.0 --port 8000
```

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Status + AI configured flag |
| POST | `/api/emergency` | Send Twilio SMS alert |
| POST | `/api/safety-summary` | AI "What to expect" text |

## The Token Company integration

Safety brief summaries call OpenAI through TTC compression:

```python
from openai import OpenAI
from thetokencompany.openai import with_compression

client = with_compression(
    OpenAI(api_key=os.environ["OPENAI_API_KEY"]),
    compression_api_key=os.environ["TTC_API_KEY"],
)
```

See `api/ai_summary.py` for the full implementation.

## Arize Phoenix (observability)

Traces all AI safety-summary LLM calls. See [`docs/ARIZE.md`](../docs/ARIZE.md).

```bash
bash scripts/start_phoenix.sh          # UI at localhost:6006
uvicorn api.server:app --reload        # API sends traces automatically
```
