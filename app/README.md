# LifeTap App

**React Native + Expo + TypeScript** — the main LifeTap product. Live map, safety briefs, panic button, alert history, and platform info for judges.

## Run

```bash
npm install
cp .env.example .env
npx expo start
```

- **Phone (best):** scan QR with Expo Go — live map + GPS
- **Web preview:** `npx expo start --web` (map fallback, full UI works)
- **Demo mode:** tap "Preview app — demo mode" on login (no Supabase/API required)

## Tabs

| Tab | What it does |
|-----|----------------|
| **Map** | Live map, destination search, Safety Brief, hold-to-alert LifeTap button |
| **History** | Every app + hardware alert with time, GPS, source filter |
| **System** | Architecture, integrations (Arize, TTC, OpenAI, Twilio, Supabase, Maps) |
| **Contacts** | Emergency SMS recipients |
| **Settings** | Account, hardware status, config |

## Alert history

- App button presses are logged locally (AsyncStorage) and to Supabase `alert_logs` when connected
- Hardware alerts from Arduino + Pi appear when logged via the API
- Demo mode still records alerts locally so you can demo without Twilio

## API

Set `EXPO_PUBLIC_API_URL` in `.env` to your FastAPI server (`../api/server.py`) for real SMS + AI summaries.
