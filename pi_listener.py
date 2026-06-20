#!/usr/bin/env python3
"""
LifeTap Base Station — single file for Raspberry Pi 3
======================================================
Arduino Uno --USB--> Pi 3 --WiFi--> Twilio SMS

SETUP (on Pi, one time):
  pip install -r requirements.txt
  cp .env.example .env   # fill in secrets
  sudo usermod -a -G dialout $USER   # then reboot

RUN:
  python3 pi_listener.py              # listen for Arduino
  python3 pi_listener.py --test-sms   # test Twilio without hardware
  python3 pi_listener.py --test       # run parsing self-tests
"""

import glob
import os
import re
import sys
import time
import unittest
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path
from typing import Optional

import serial
from dotenv import load_dotenv
from twilio.rest import Client

# Load secrets from .env (never commit .env — see .gitignore)
load_dotenv(Path(__file__).resolve().parent / ".env")

# =============================================================================
# CONFIG — set values in .env (see .env.example)
# =============================================================================
TWILIO_ACCOUNT_SID = os.environ.get("TWILIO_ACCOUNT_SID", "")
TWILIO_AUTH_TOKEN = os.environ.get("TWILIO_AUTH_TOKEN", "")
TWILIO_PHONE_NUMBER = os.environ.get("TWILIO_PHONE_NUMBER", "")
EMERGENCY_CONTACTS = [
    n.strip()
    for n in os.environ.get("EMERGENCY_CONTACTS", "").split(",")
    if n.strip()
]

SERIAL_PORT = os.environ.get("SERIAL_PORT", "")  # auto-detect if empty
BAUD_RATE = 9600
COOLDOWN_SECONDS = 30
LOG_FILE = "mayday_log.txt"

# =============================================================================
# Serial helpers
# =============================================================================
LEGACY_COORDS = re.compile(
    r"^(?:EMERGENCY|ALERT),(?P<lat>-?\d+\.\d+),(?P<lon>-?\d+\.\d+)$"
)
LEGACY_NOFIX = re.compile(r"^(?:EMERGENCY|ALERT),(?:NOFIX|NO_GPS_FIX)$")


def find_arduino_port() -> str:
    candidates = sorted(glob.glob("/dev/ttyACM*") + glob.glob("/dev/ttyUSB*"))
    return candidates[0] if candidates else "/dev/ttyACM0"


def resolve_serial_port() -> str:
    return SERIAL_PORT or find_arduino_port()


# =============================================================================
# Data types
# =============================================================================
@dataclass
class GpsState:
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    altitude: Optional[float] = None
    speed: Optional[float] = None
    last_update: Optional[datetime] = None


@dataclass
class EmergencyAlert:
    has_fix: bool
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    device_timestamp: Optional[str] = None


# =============================================================================
# Base station
# =============================================================================
@dataclass
class MaydayBaseStation:
    gps: GpsState = field(default_factory=GpsState)
    twilio_client: Optional[Client] = None
    last_sms_time: float = 0.0

    def initialize(self) -> bool:
        print("Initializing LifeTap Base Station (Raspberry Pi 3)...")
        if not TWILIO_ACCOUNT_SID or not TWILIO_AUTH_TOKEN:
            print("ERROR: Set TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN in .env")
            return False
        if not TWILIO_PHONE_NUMBER:
            print("ERROR: Set TWILIO_PHONE_NUMBER in .env")
            return False
        if not EMERGENCY_CONTACTS:
            print("ERROR: Set EMERGENCY_CONTACTS in .env (comma-separated)")
            return False
        try:
            self.twilio_client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
            print("Twilio ready")
        except Exception as exc:
            print(f"Twilio init failed: {exc}")
            return False
        return True

    def log_event(self, event_type: str, message: str) -> None:
        entry = f"[{datetime.now():%Y-%m-%d %H:%M:%S}] {event_type}: {message}"
        print(entry)
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(entry + "\n")

    def process_line(self, line: str) -> None:
        line = line.strip()
        if not line:
            return
        if line.startswith("EMERGENCY:"):
            self.handle_emergency(line)
        elif line.startswith("GPS:"):
            self.process_gps(line.replace("GPS:", "", 1))
        elif line.startswith("MAYDAY:"):
            self.log_event("STATUS", line.replace("MAYDAY:", "", 1))
        else:
            legacy = self._parse_legacy(line)
            if legacy:
                self._send_emergency_sms(legacy)

    def _parse_legacy(self, line: str) -> Optional[EmergencyAlert]:
        if LEGACY_NOFIX.match(line):
            return EmergencyAlert(has_fix=False)
        match = LEGACY_COORDS.match(line)
        if match:
            return EmergencyAlert(
                has_fix=True,
                latitude=float(match.group("lat")),
                longitude=float(match.group("lon")),
            )
        return None

    def process_gps(self, data: str) -> None:
        if data == "SEARCHING":
            print("GPS: searching for fix...")
            return
        try:
            parts = data.split(",")
            self.gps.latitude = float(parts[0])
            self.gps.longitude = float(parts[1])
            self.gps.altitude = float(parts[2]) if len(parts) > 2 else None
            self.gps.speed = float(parts[3]) if len(parts) > 3 else None
            self.gps.last_update = datetime.now()
            print(
                f"GPS: {self.gps.latitude:.6f}, {self.gps.longitude:.6f} "
                f"(alt {self.gps.altitude}m, {self.gps.speed} km/h)"
            )
        except (ValueError, IndexError) as exc:
            print(f"GPS parse error: {exc}")

    def handle_emergency(self, line: str) -> None:
        payload = line.split(":", 1)[1]
        if payload == "NO_GPS_FIX":
            alert = EmergencyAlert(has_fix=False)
        else:
            parts = payload.split(",", 2)
            try:
                alert = EmergencyAlert(
                    has_fix=True,
                    latitude=float(parts[0]),
                    longitude=float(parts[1]),
                    device_timestamp=parts[2] if len(parts) > 2 else None,
                )
                self.gps.latitude = alert.latitude
                self.gps.longitude = alert.longitude
                self.gps.last_update = datetime.now()
            except (ValueError, IndexError):
                alert = EmergencyAlert(has_fix=False)
                self.log_event("ERROR", f"Bad emergency payload: {line}")
        self._send_emergency_sms(alert)

    def _build_sms(self, alert: EmergencyAlert) -> str:
        now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        if alert.has_fix and alert.latitude is not None and alert.longitude is not None:
            maps = f"https://www.google.com/maps?q={alert.latitude},{alert.longitude}"
            loc = f"Lat: {alert.latitude:.6f}, Lng: {alert.longitude:.6f}"
        else:
            maps = "Location unavailable"
            loc = "GPS location not available"
        ts = alert.device_timestamp or "Unknown"
        return (
            "LifeTap EMERGENCY ALERT\n\n"
            "An emergency has been triggered!\n\n"
            f"Location: {loc}\n"
            f"Device time: {ts}\n"
            f"Base station: {now}\n\n"
            f"Google Maps: {maps}\n\n"
            "Please respond immediately!"
        )

    def _send_emergency_sms(self, alert: EmergencyAlert) -> None:
        now = time.time()
        if now - self.last_sms_time < COOLDOWN_SECONDS:
            print("Emergency ignored (cooldown)")
            return
        assert self.twilio_client is not None
        body = self._build_sms(alert)
        sent = 0
        for contact in EMERGENCY_CONTACTS:
            try:
                msg = self.twilio_client.messages.create(
                    body=body,
                    from_=TWILIO_PHONE_NUMBER,
                    to=contact,
                )
                print(f"SMS sent to {contact} ({msg.sid})")
                sent += 1
            except Exception as exc:
                print(f"SMS failed to {contact}: {exc}")
        if sent:
            self.last_sms_time = now
            self.log_event("EMERGENCY", body.replace("\n", " | "))
        else:
            self.log_event("ERROR", "All SMS sends failed")

    def run(self) -> None:
        port = resolve_serial_port()
        print(f"Pi 3 listening on {port} @ {BAUD_RATE} baud...")
        print("Plug Arduino into Pi USB. Press button to trigger alert.")
        buffer = ""
        try:
            ser = serial.Serial(
                port, BAUD_RATE, timeout=1, dsrdtr=False, rtscts=False
            )
        except serial.SerialException as exc:
            print(f"Cannot open {port}: {exc}")
            print("Run: ls /dev/ttyACM*")
            print("Fix permissions: sudo usermod -a -G dialout $USER  then reboot")
            sys.exit(1)
        with ser:
            time.sleep(2)
            while True:
                chunk = ser.read(ser.in_waiting or 1)
                if not chunk:
                    continue
                buffer += chunk.decode("utf-8", errors="ignore")
                while "\n" in buffer:
                    line, buffer = buffer.split("\n", 1)
                    self.process_line(line)


# =============================================================================
# Test helpers (no hardware needed)
# =============================================================================
def parse_alert_line(line: str) -> Optional[EmergencyAlert]:
    """Parse a single serial line (used by self-tests)."""
    station = MaydayBaseStation()
    line = line.strip()
    if not line:
        return None
    if line.startswith("EMERGENCY:"):
        payload = line.split(":", 1)[1]
        if payload == "NO_GPS_FIX":
            return EmergencyAlert(has_fix=False)
        parts = payload.split(",", 2)
        try:
            return EmergencyAlert(
                has_fix=True,
                latitude=float(parts[0]),
                longitude=float(parts[1]),
                device_timestamp=parts[2] if len(parts) > 2 else None,
            )
        except (ValueError, IndexError):
            return None
    return station._parse_legacy(line)


def test_sms() -> None:
    """Send 2 test texts — run before hardware is connected."""
    station = MaydayBaseStation()
    if not station.initialize():
        sys.exit(1)
    print("=== Test 1: GPS fix (Berkeley) ===")
    station._send_emergency_sms(
        EmergencyAlert(has_fix=True, latitude=37.8719, longitude=-122.2585)
    )
    station.last_sms_time = 0  # bypass cooldown for test 2
    print("\n=== Test 2: No GPS fix ===")
    station._send_emergency_sms(EmergencyAlert(has_fix=False))
    print("\nDone — check your phone for 2 texts.")


class _SelfTests(unittest.TestCase):
    def test_emergency_with_fix(self):
        alert = parse_alert_line("EMERGENCY:37.871900,-122.258500,2024-6-20 10:30:45")
        assert alert is not None
        self.assertTrue(alert.has_fix)
        self.assertAlmostEqual(alert.latitude, 37.8719)

    def test_emergency_no_gps(self):
        alert = parse_alert_line("EMERGENCY:NO_GPS_FIX")
        assert alert is not None
        self.assertFalse(alert.has_fix)

    def test_legacy_format(self):
        alert = parse_alert_line("EMERGENCY,37.871900,-122.258500")
        assert alert is not None
        self.assertTrue(alert.has_fix)

    def test_gps_update(self):
        station = MaydayBaseStation()
        station.process_gps("37.871900,-122.258500,100.5,5.2")
        self.assertAlmostEqual(station.gps.latitude, 37.8719)

    def test_garbage_ignored(self):
        self.assertIsNone(parse_alert_line("hello"))


def run_self_tests() -> None:
    suite = unittest.defaultTestLoader.loadTestsFromTestCase(_SelfTests)
    result = unittest.TextTestRunner(verbosity=2).run(suite)
    sys.exit(0 if result.wasSuccessful() else 1)


# =============================================================================
# Entry point
# =============================================================================
def main() -> None:
    if len(sys.argv) > 1:
        if sys.argv[1] == "--test-sms":
            test_sms()
            return
        if sys.argv[1] == "--test":
            run_self_tests()
            return
        print("Usage: python3 pi_listener.py [--test-sms | --test]")
        sys.exit(1)

    station = MaydayBaseStation()
    if not station.initialize():
        sys.exit(1)
    station.run()


if __name__ == "__main__":
    main()
