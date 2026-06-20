# LifeTap

**Your lifeline when seconds matter.**

LifeTap is a personal safety platform that combines a physical panic button with a smart mobile companion app. Press the hardware button for instant local buzzer feedback + GPS SMS alerts, or use the app for live safety intelligence wherever you go.

Built at the Berkeley Hackathon.

---

## System overview

```
┌─────────────────────────────────────────────────────────────┐
│                        LifeTap                              │
├──────────────────────────┬──────────────────────────────────┤
│   Hardware (Option 1)    │   Mobile App (Option 2)          │
│   Arduino Uno + GPS      │   Live maps + safety intel       │
│   → Raspberry Pi 3       │   Emergency contacts + alerts    │
│   → Twilio SMS           │   Panic button in-app            │
└──────────────────────────┴──────────────────────────────────┘
```

| Layer | Role |
|-------|------|
| **Arduino Uno** | Panic button, GY-NEO6M GPS, buzzer — instant local response |
| **Raspberry Pi 3** | Base station — reads USB serial, sends SMS via Twilio |
| **LifeTap App** *(in development)* | Lifeline-style maps, destination safety intel, live location alerts |

---

## Hardware wiring (Arduino Uno)

| Component | Connection |
|-----------|------------|
| GY-NEO6M VCC | 5V |
| GY-NEO6M GND | GND |
| GY-NEO6M TX | Arduino pin 3 |
| GY-NEO6M RX | Arduino pin 4 |
| Panic button | Pin 2 ↔ GND |
| Buzzer + | Pin 8 |
| Buzzer − | GND |
| Arduino ↔ Pi 3 | USB cable |

Upload `arduino/mayday/mayday.ino` via Arduino IDE (requires **TinyGPSPlus** library).

---

## Pi 3 setup

```bash
git clone https://github.com/YOUR_USERNAME/LifeTap.git
cd LifeTap

pip install -r requirements.txt
cp .env.example .env        # fill in Twilio credentials
bash setup_pi.sh              # serial permissions
sudo reboot

python3 pi_listener.py        # start base station
```

### Commands

| Command | Description |
|---------|-------------|
| `python3 pi_listener.py` | Listen for Arduino over USB, send SMS on emergency |
| `python3 pi_listener.py --test-sms` | Test Twilio without hardware |
| `python3 pi_listener.py --test` | Run serial parsing self-tests |

---

## Environment variables

Copy `.env.example` → `.env`. **Never commit `.env`.**

```env
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=+1...
EMERGENCY_CONTACTS=+1...,+1...
```

Twilio trial accounts must [verify recipient numbers](https://www.twilio.com/docs/messaging/guides/how-to-use-your-free-trial-account) before SMS will deliver.

---

## Serial protocol

Arduino → Pi over USB @ 9600 baud:

```
MAYDAY:SYSTEM_START
GPS:lat,lon,alt,speed
GPS:SEARCHING
EMERGENCY:lat,lon,timestamp
EMERGENCY:NO_GPS_FIX
MAYDAY:EMERGENCY_ACTIVATED
MAYDAY:EMERGENCY_DEACTIVATED
```

---

## Project structure

```
LifeTap/
├── pi_listener.py              # Pi base station (single file)
├── arduino/mayday/mayday.ino   # Arduino firmware
├── website/                    # Launch / demo site
├── docs/
│   └── CLAUDE_APP_PROMPT.md    # Prompt to build the mobile app
├── .env.example
├── requirements.txt
└── setup_pi.sh
```

---

## Mobile app (in development)

We are building the **LifeTap mobile app** — a lifeline-style safety companion with:

- Google Maps live navigation
- Destination safety briefing (crime, natural disasters, recent news)
- Live location monitoring with danger updates
- In-app panic button as a second alert channel
- Emergency contact network

See [`docs/CLAUDE_APP_PROMPT.md`](docs/CLAUDE_APP_PROMPT.md) for the full product spec to paste into Claude or your AI coding assistant.

---

## Demo tips

- GPS needs open sky — test outdoors before judging
- Set `DEMO_MODE = true` in `mayday.ino` for guaranteed map coords indoors
- 30-second cooldown prevents SMS spam on repeated button presses

---

## License

MIT
