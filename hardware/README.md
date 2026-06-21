# LifeTap Hardware

Everything that connects **Arduino Uno → Raspberry Pi 3 → Twilio SMS**.

This folder is what you wire up, upload, and run on the Pi. The mobile app lives in `../app/` and the demo site in `../website/`.

## What's in here

```
hardware/
├── firmware/mayday/mayday.ino   ← Upload to Arduino Uno
├── pi_listener.py               ← Run on Raspberry Pi 3
├── setup_pi.sh                  ← One-time Pi setup
└── requirements.txt
```

## Wiring (Arduino Uno)

| Part | Pin |
|------|-----|
| Panic button | 2 → GND |
| Buzzer + | 8 |
| Buzzer − | GND |
| GPS TX | → Arduino pin 3 |
| GPS RX | ← Arduino pin 4 |
| Arduino ↔ Pi | USB cable |

## Quick start (Pi 3)

```bash
pip install -r requirements.txt
cp ../.env.example ../.env    # Twilio credentials
bash setup_pi.sh
sudo reboot
python3 pi_listener.py
```

## Serial protocol (9600 baud)

```
EMERGENCY:lat,lon,timestamp
EMERGENCY:NO_GPS_FIX
GPS:lat,lon,alt,speed
MAYDAY:SYSTEM_START
```

## Integration with app

Both hardware and app send alerts through the same pipeline:

```
Hardware button → Arduino → USB → Pi (pi_listener.py) → Twilio SMS
App LifeTap btn → API (../api/server.py)              → Twilio SMS
```

Emergency contacts can be shared via Supabase (`../supabase/`).
