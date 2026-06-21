# LifeTap Web v2

Mobile-first AI safety dashboard — React + TypeScript + Tailwind + Dexie (IndexedDB).

## Run

```bash
cd web
npm install
npm run dev
```

Open **http://localhost:5173** (phone: use Network URL from terminal).

Set `VITE_API_URL=http://localhost:8000` in `.env` for live briefs + risk events.

## PR 1 ✅ (this build)

- Mobile-first layout: status bar → map (60vh) → safety brief → sticky alert button
- IndexedDB tables: `presses`, `route_history`, `risk_pings`, `contacts`, `briefs`
- Hold 1.5s + 5s cancel countdown; logs every press (including cancels)
- History timeline grouped by day
- Nominatim destination autocomplete
- Onboarding (3 cards, first visit)
- Dark mode via system preference
- Shield favicon

## PR 2 foundation ✅

- `GET /api/brief` — headlines, weather, AI summary, risk score (Arize-wrapped LLM)
- `GET /api/risk-events` — USGS + NOAA + Berkeley demo events
- `supabase/migrations/002_risk_events_postgis.sql`

## PR 3 (next)

- Safest route (OSRM), press-risk classifier tuning, Capacitor shell, Twilio SMS polish, deploy
