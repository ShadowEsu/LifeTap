// Panic button — Arduino Uno + GY-NEO6M GPS → Raspberry Pi 3 over USB
// Sends: EMERGENCY,lat,lon  or  EMERGENCY,NOFIX

#include <SoftwareSerial.h>
#include <TinyGPSPlus.h>

TinyGPSPlus gps;

const int buttonPin = 2;
const int buzzerPin = 8;
const int gpsRxPin = 3;  // Uno RX ← GPS TX  (Uno has no Serial1!)
const int gpsTxPin = 4;  // Uno TX → GPS RX

// true = active buzzer (beeps on HIGH); false = passive piezo (needs tone())
const bool ACTIVE_BUZZER = true;

// Set true for indoor demos when GPS has no sky view
const bool DEMO_MODE = false;
const double DEMO_LAT = 37.8719;
const double DEMO_LON = -122.2585;

const unsigned long DEBOUNCE_MS = 50;
const unsigned long COOLDOWN_MS = 30000;

SoftwareSerial gpsSerial(gpsRxPin, gpsTxPin);

bool lastButtonState = HIGH;
unsigned long lastDebounceTime = 0;
unsigned long lastAlertTime = 0;

void soundBuzzer() {
  if (ACTIVE_BUZZER) {
    digitalWrite(buzzerPin, HIGH);
    delay(500);
    digitalWrite(buzzerPin, LOW);
  } else {
    tone(buzzerPin, 2000, 500);
  }
}

void emergencyActivated() {
  // Buzz first — don't wait for GPS
  soundBuzzer();

  bool hasFix = gps.location.isValid();
  double lat = gps.location.lat();
  double lon = gps.location.lng();

  if (DEMO_MODE) {
    Serial.print("EMERGENCY,");
    Serial.print(DEMO_LAT, 6);
    Serial.print(",");
    Serial.println(DEMO_LON, 6);
  } else if (hasFix) {
    Serial.print("EMERGENCY,");
    Serial.print(lat, 6);
    Serial.print(",");
    Serial.println(lon, 6);
  } else {
    Serial.println("EMERGENCY,NOFIX");
  }
}

void setup() {
  Serial.begin(115200);  // USB to Pi — must match pi_listener.py
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(buzzerPin, OUTPUT);
  digitalWrite(buzzerPin, LOW);

  gpsSerial.begin(9600);  // GY-NEO6M default baud

  delay(1000);
}

void loop() {
  // Keep GPS updated continuously
  while (gpsSerial.available() > 0) {
    gps.encode(gpsSerial.read());
  }

  int reading = digitalRead(buttonPin);

  if (reading != lastButtonState) {
    lastDebounceTime = millis();
  }

  if ((millis() - lastDebounceTime) > DEBOUNCE_MS) {
    // Detect single press (HIGH → LOW), not held-down spam
    if (reading == LOW && lastButtonState == HIGH) {
      unsigned long now = millis();
      if (now - lastAlertTime >= COOLDOWN_MS) {
        lastAlertTime = now;
        emergencyActivated();
      }
    }
  }

  lastButtonState = reading;
}
