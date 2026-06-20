/*
 * Mayday Emergency Alert Device
 * Arduino Uno or Pro Mini 3.3V + GY-NEO6M GPS + Button + Buzzer
 * USB serial to Raspberry Pi base station @ 9600 baud
 *
 * Messages:
 *   MAYDAY:SYSTEM_START
 *   GPS:lat,lon,alt,speed  |  GPS:SEARCHING
 *   EMERGENCY:lat,lon,timestamp  |  EMERGENCY:NO_GPS_FIX
 *   MAYDAY:EMERGENCY_ACTIVATED / DEACTIVATED
 */

#include <TinyGPS++.h>
#include <SoftwareSerial.h>

// --- Board pin map (set ONE to 1) ---
#define USE_UNO       1   // Uno: buzzer pin 8, GPS on 3/4
#define USE_PRO_MINI  0   // Pro Mini: buzzer pin 3, GPS on 4/5

#if USE_UNO
  const int EMERGENCY_BUTTON = 2;
  const int BUZZER_PIN = 8;
  const int GPS_RX = 3;   // Arduino RX <- GPS TX
  const int GPS_TX = 4;   // Arduino TX -> GPS RX
#elif USE_PRO_MINI
  const int EMERGENCY_BUTTON = 2;
  const int BUZZER_PIN = 3;
  const int GPS_RX = 4;
  const int GPS_TX = 5;
#endif

const int STATUS_LED = 13;

// Set true for indoor demos (sends fake coords on emergency)
const bool DEMO_MODE = false;
const double DEMO_LAT = 37.8719;
const double DEMO_LON = -122.2585;

TinyGPSPlus gps;
SoftwareSerial gpsSerial(GPS_RX, GPS_TX);

bool emergencyActive = false;
unsigned long emergencyStartTime = 0;
const unsigned long EMERGENCY_DURATION = 5000;

unsigned long lastGPSUpdate = 0;
const unsigned long GPS_UPDATE_INTERVAL = 1000;

unsigned long lastDebounceTime = 0;
const unsigned long DEBOUNCE_MS = 50;
bool lastButtonState = HIGH;

void sendEmergencyAlert() {
  if (DEMO_MODE) {
    Serial.print("EMERGENCY:");
    Serial.print(DEMO_LAT, 6);
    Serial.print(",");
    Serial.print(DEMO_LON, 6);
    Serial.print(",");
    Serial.println("DEMO");
    return;
  }

  if (gps.location.isValid()) {
    Serial.print("EMERGENCY:");
    Serial.print(gps.location.lat(), 6);
    Serial.print(",");
    Serial.print(gps.location.lng(), 6);
    Serial.print(",");
    Serial.print(gps.date.year());
    Serial.print("-");
    Serial.print(gps.date.month());
    Serial.print("-");
    Serial.print(gps.date.day());
    Serial.print(" ");
    Serial.print(gps.time.hour());
    Serial.print(":");
    Serial.print(gps.time.minute());
    Serial.print(":");
    Serial.println(gps.time.second());
  } else {
    Serial.println("EMERGENCY:NO_GPS_FIX");
  }
}

void triggerEmergency() {
  emergencyActive = true;
  emergencyStartTime = millis();

  digitalWrite(BUZZER_PIN, HIGH);
  digitalWrite(STATUS_LED, HIGH);

  sendEmergencyAlert();
  Serial.println("MAYDAY:EMERGENCY_ACTIVATED");
}

void deactivateEmergency() {
  emergencyActive = false;
  digitalWrite(BUZZER_PIN, LOW);
  digitalWrite(STATUS_LED, LOW);
  Serial.println("MAYDAY:EMERGENCY_DEACTIVATED");
}

void updateGPS() {
  if (gps.location.isValid()) {
    Serial.print("GPS:");
    Serial.print(gps.location.lat(), 6);
    Serial.print(",");
    Serial.print(gps.location.lng(), 6);
    Serial.print(",");
    Serial.print(gps.altitude.meters(), 1);
    Serial.print(",");
    Serial.println(gps.speed.kmph(), 1);
  } else {
    Serial.println("GPS:SEARCHING");
  }
}

void setup() {
  pinMode(EMERGENCY_BUTTON, INPUT_PULLUP);
  pinMode(BUZZER_PIN, OUTPUT);
  pinMode(STATUS_LED, OUTPUT);
  digitalWrite(BUZZER_PIN, LOW);

  Serial.begin(9600);
  gpsSerial.begin(9600);

  digitalWrite(STATUS_LED, HIGH);
  delay(500);
  digitalWrite(STATUS_LED, LOW);

  Serial.println("MAYDAY:SYSTEM_START");
}

void loop() {
  while (gpsSerial.available() > 0) {
    gps.encode(gpsSerial.read());
  }

  int reading = digitalRead(EMERGENCY_BUTTON);
  if (reading != lastButtonState) {
    lastDebounceTime = millis();
  }

  if ((millis() - lastDebounceTime) > DEBOUNCE_MS) {
    if (reading == LOW && lastButtonState == HIGH && !emergencyActive) {
      triggerEmergency();
    }
  }
  lastButtonState = reading;

  if (emergencyActive && (millis() - emergencyStartTime >= EMERGENCY_DURATION)) {
    deactivateEmergency();
  }

  if (millis() - lastGPSUpdate >= GPS_UPDATE_INTERVAL) {
    updateGPS();
    lastGPSUpdate = millis();
  }
}
