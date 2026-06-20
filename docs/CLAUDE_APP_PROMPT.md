# LifeTap Mobile App — Claude / AI Build Prompt

Copy everything below the line and paste it into Claude (or your AI coding assistant) to start building the LifeTap mobile app.

---

## PROMPT START

You are building **LifeTap** — a personal safety mobile app (iOS + Android, React Native or Expo preferred) that works alongside our existing hardware panic button system. LifeTap is a **lifeline-style safety companion**: live maps, real-time location intelligence, destination safety briefings, and emergency alerts.

### Existing hardware stack (already built — do NOT rebuild)

We already have:
- **Arduino Uno** with panic button (pin 2), GY-NEO6M GPS, active buzzer (pin 8)
- **Raspberry Pi 3** running `pi_listener.py` — listens on USB serial @ 9600 baud, sends Twilio SMS on `EMERGENCY:` messages
- Serial protocol: `EMERGENCY:lat,lon,timestamp`, `EMERGENCY:NO_GPS_FIX`, `GPS:lat,lon,alt,speed`, `MAYDAY:SYSTEM_START`

The app is **Option 2** — a software-only safety layer that complements the physical button. Users can alert contacts via the app even without hardware.

---

### Core product vision

LifeTap should feel like a **personal lifeline** — not a generic map app. The user opens it before or during a trip and always knows:
1. Where they are and what's happening around them **right now**
2. What to expect at their **destination**
3. How to reach their **emergency network** in one tap

---

### Must-have features (MVP)

#### 1. Live map & navigation
- Google Maps SDK integration (live map, user location dot, route drawing)
- Search bar: user types a destination (address, place name, or lat/lng)
- Show route from current location → destination
- ETA, distance, and turn-by-turn basics

#### 2. Destination safety briefing
When user searches or selects a destination, pull and display a **Safety Brief** card:

| Section | Content |
|---------|---------|
| **Crime area** | Crime index / safety score for destination radius (use public APIs or aggregated data — e.g. FBI UCR, SpotCrime, or mock with clear "demo data" label) |
| **Natural disasters** | Active alerts: earthquakes, floods, wildfires, hurricanes within 50mi (NOAA / USGS APIs) |
| **Recent news** | 3–5 headlines relevant to destination area (NewsAPI or Google News RSS) |
| **What to expect** | AI-generated 2–3 sentence summary: "Evening in downtown Oakland — moderate foot traffic, recent car break-ins reported in parking garages, no active weather alerts." |
| **Panic button probability** | A contextual score (0–100%) estimating likelihood user might need the hardware/app panic button based on combined risk signals — show as a meter with plain-language label (e.g. "Low risk" / "Elevated — stay aware") |

#### 3. Live location monitoring
- Background or foreground location updates every 30–60 seconds while app is active
- **Current location Safety Brief** updates automatically as user moves
- Push notification if risk level crosses a threshold (e.g. enters high-crime zone, disaster alert issued nearby)

#### 4. Emergency alert (in-app panic button)
- Large, always-accessible red **LifeTap** button on map screen
- On press:
  - Haptic feedback + confirmation animation
  - Send push/SMS to user's emergency contacts (Twilio backend — same as hardware)
  - Include live GPS coords + Google Maps link
  - Optional: notify contacts who also have LifeTap app installed
- 30-second cooldown (match hardware behavior)

#### 5. Emergency contacts
- User adds phone numbers + names
- Contacts receive SMS alerts from both hardware button AND app button
- Store in Supabase (auth + contacts table) or secure backend

---

### Tech stack (recommended)

| Layer | Choice |
|-------|--------|
| Mobile | React Native + Expo |
| Maps | Google Maps SDK (`react-native-maps` + Google Maps API key) |
| Backend | Supabase (auth, contacts, alert logs) + optional Node/Python webhook for Twilio |
| SMS | Twilio (credentials in `.env`, never in client) |
| News | NewsAPI.org or Google News RSS |
| Disasters | NOAA Weather API, USGS Earthquake API |
| Crime | SpotCrime API or mock layer for demo |
| AI summaries | Claude API or OpenAI — summarize fetched news + risk data into "What to expect" |

All API keys in `.env` — never commit secrets.

---

### Screen flow

```
Splash → Login/Signup (Supabase Auth)
  → Home (Live Map)
      ├── Search destination → Safety Brief sheet
      ├── Current location Safety Brief (auto-updating card at bottom)
      ├── LifeTap panic button (floating, bottom-center)
      └── Settings
            ├── Emergency contacts
            ├── Alert preferences
            └── Hardware status (optional: "Pi base station connected" indicator)
```

---

### UI / UX direction

- Dark theme, high contrast — usable at night / under stress
- Red accent for emergency actions only
- Safety Brief cards: scannable, icon + label + one-line summary per risk category
- Panic button: minimum 64px tap target, requires hold-to-confirm (1.5s) OR double-tap to prevent accidents
- Accessibility: VoiceOver labels, large text support

---

### Data models (Supabase)

```sql
-- users (handled by Supabase Auth)

create table emergency_contacts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  name text not null,
  phone text not null,
  created_at timestamptz default now()
);

create table alert_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  source text check (source in ('hardware', 'app')),
  latitude double precision,
  longitude double precision,
  message text,
  created_at timestamptz default now()
);

create table safety_cache (
  id uuid primary key default gen_random_uuid(),
  lat_rounded numeric,
  lng_rounded numeric,
  crime_score numeric,
  disaster_alerts jsonb,
  news_headlines jsonb,
  summary text,
  panic_probability numeric,
  fetched_at timestamptz default now()
);
```

---

### Backend webhook (Twilio SMS from app)

```
POST /api/emergency
Authorization: Bearer <supabase_jwt>
Body: { latitude, longitude, source: "app" }

→ Lookup user's emergency_contacts
→ Send Twilio SMS to each contact
→ Log to alert_logs
→ Return { success: true, contacts_notified: N }
```

Twilio credentials live server-side only (Supabase Edge Function or small Python/Node server).

---

### Integration with hardware (future)

- Pi base station could POST to same `/api/emergency` endpoint when Arduino triggers
- App shows "Last hardware alert: 2 min ago at [map pin]" in settings
- Unified alert log for hardware + app sources

---

### MVP acceptance criteria

- [ ] User can sign up, add emergency contacts
- [ ] Live map shows user location
- [ ] User can search a destination and see Safety Brief
- [ ] Current location Safety Brief updates as user moves
- [ ] In-app panic button sends real SMS via Twilio to contacts
- [ ] Crime, disaster, and news sections populate (real API or labeled demo data)
- [ ] Panic probability meter displays with explanation
- [ ] All secrets in `.env`, nothing sensitive in repo

---

### What to build first

1. Expo app scaffold + Google Maps + user location
2. Supabase auth + emergency contacts CRUD
3. Safety Brief UI with mock data
4. Wire real APIs (NOAA, NewsAPI, crime source)
5. Twilio Edge Function for app panic button
6. Polish UI + panic button hold-to-confirm

Start with step 1. Ask me for API keys and design preferences before proceeding to Twilio integration.

## PROMPT END
