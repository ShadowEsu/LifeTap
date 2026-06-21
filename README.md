# LifeTap

**Your lifeline when seconds matter.**

Personal safety platform — hardware panic button + mobile app + unified SMS alerts.

## Folder map (for judges)

| Folder | What to show | Path |
|--------|--------------|------|
| **`hardware/`** | Arduino firmware + Pi base station | `hardware/firmware/mayday/mayday.ino`, `hardware/pi_listener.py` |
| **`web/`** | **Main app** (React, desktop + phone) | `cd web && npm run dev` |
| **`app/`** | Expo mobile (optional) | `cd app && npx expo start` |
| **`website/`** | Legacy static pages | Optional |
| **`api/`** | App → Twilio webhook | `api/server.py` |

## Run the app (web — recommended)

```bash
cd web
npm install
npm run dev
```

Open **http://localhost:5173** — works on laptop and phone. Left sidebar: Map, History, Contacts, System.

## Preview legacy website (optional)

## Quick start

### Hardware (Pi 3)
```bash
cd hardware
pip install -r requirements.txt
cp ../.env.example ../.env
python3 pi_listener.py
```

### Mobile app
```bash
cd app
npm install && npx expo start
```

### API (app alerts + AI summaries)
```bash
pip install -r api/requirements.txt
cp .env.example .env   # OPENAI_API_KEY + TTC_API_KEY + Twilio
uvicorn api.server:app --reload --host 0.0.0.0 --port 8000
```

AI "What to expect" summaries use **OpenAI** + **The Token Company** compression, traced in **Arize Phoenix**.

## Architecture

```
hardware/  Arduino → Pi → Twilio SMS
app/       Mobile → api/ → Twilio SMS
website/   Dashboard showing both paths
```

See `hardware/README.md` and `app/README.md` for details.
