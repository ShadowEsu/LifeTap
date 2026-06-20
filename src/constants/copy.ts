export const SITE = {
  name: "LifeTap",
  tagline: "One press. Help arrives.",
  description:
    "A hardware panic button that sends GPS coordinates via SMS the instant it's pressed.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lifetap.com",
} as const;

export const CALENDLY_URL =
  "https://calendly.com/prestonjaysusanto/regrade-interview-rounds";

export const YC_BADGE = {
  label: "Applying to Y Combinator",
  batch: "Winter 2026 Batch",
} as const;

export const NAV_LINKS = [
  { label: "Prototype", href: "#prototype" },
  { label: "How it works", href: "#how" },
  { label: "Docs", href: "/docs" },
  { label: "The difference", href: "#two-futures" },
] as const;

export const TICKER_ITEMS = [
  "534K missing person records — US 2024",
  "59K+ died in Turkey–Syria earthquake",
  "41,400 US senior fall deaths in 2023",
  "<10s response · 5m GPS · 12hr battery",
  "3.2m GPS tested · 7.3s SMS avg · $80 hardware",
] as const;

export const HOW_IT_WORKS = [
  { title: "Press", body: "One button. Works in the dark." },
  { title: "Locate", body: "Satellite GPS locks your position." },
  { title: "Alert", body: "SMS with a Maps link to every contact." },
] as const;

export const WAITLIST_PERKS = [
  "20% off launch price",
  "First devices shipped",
  "Free priority shipping",
] as const;

export const DEVICE_SPECS = [
  { label: "Enclosure", value: "80 × 60 × 25 mm", note: "ABS plastic + aluminum · IP67 target" },
  { label: "Weight", value: "120 g", note: "Fully assembled unit" },
  { label: "Power bank", value: "10,000 mAh · 5V", note: "USB-C rechargeable" },
  { label: "Logic rail", value: "3.3V via MT3608", note: "Boost from 5V bank" },
  { label: "GPS", value: "5 m accuracy", note: "GPS + GLONASS · 3.2 m tested avg" },
  { label: "Runtime", value: "8–12 hours", note: "12 hr continuous in field tests" },
  { label: "Response", value: "<10 seconds", note: "Press to SMS dispatch" },
  { label: "SMS delivery", value: "7.3 s avg", note: "Twilio to all contacts" },
  { label: "Alerts per charge", value: "500+", note: "Full GPS + SMS cycles" },
  { label: "Charger module", value: "25 × 18 × 3 mm", note: "TP4056 · 1A CC/CV · ~4 hr full charge" },
  { label: "Alarm", value: "95 dB", note: "Piezo buzzer · NPN transistor drive" },
  { label: "BOM cost", value: "$80", note: "Per unit · 99.95% uptime in testing" },
] as const;

export const HACKATHON_HIGHLIGHTS = [
  { value: "<10s", label: "Response time" },
  { value: "5m", label: "GPS accuracy" },
  { value: "12hr", label: "Battery life" },
  { value: "$80", label: "Total cost" },
] as const;

export const TESTING_RESULTS = [
  { value: "3.2m", label: "GPS avg accuracy" },
  { value: "7.3s", label: "SMS delivery avg" },
  { value: "12hr", label: "Continuous runtime" },
  { value: "99.95%", label: "Success rate" },
] as const;

export const SOFTWARE_FEATURES = [
  {
    title: "GPS tracking",
    body: "Real-time satellite positioning with GPS, GLONASS, and Galileo — 5 m rated, 3.2 m tested.",
  },
  {
    title: "Twilio SMS",
    body: "Instant alerts to emergency contacts with Google Maps links and situation details.",
  },
  {
    title: "AI classification",
    body: "ML classifies emergency type from button press patterns and context — 85%+ accuracy.",
  },
  {
    title: "Web dashboard",
    body: "Live device status, alert history, and location tracking for responders.",
  },
] as const;

export const HARDWARE_COMPONENTS = [
  {
    name: "Arduino Pro Mini 3.3V",
    detail: "Main controller · low power · GPIO 4 button · GPIO 17 buzzer",
  },
  {
    name: "GY-NEO6M GPS",
    detail: "Satellite fix · UART · switched via IRLZ44N MOSFET · 5V VCC",
  },
  {
    name: "Emergency button + buzzer",
    detail: "10KΩ pull-up · 0.1μF debounce · 2N2222 transistor · 95 dB piezo",
  },
  {
    name: "TP4056 charger",
    detail: "1A CC/CV · 25×18×3 mm · overcharge & short-circuit protection",
  },
  {
    name: "MT3608 boost + 10,000mAh bank",
    detail: "5V → 3.3V logic rail · 8–12 hr active · USB-C charge input",
  },
  {
    name: "Status LEDs",
    detail: "GPIO 27 green · GPIO 22 red · 330Ω current limit",
  },
] as const;

export const POWER_DIAGRAM = `                    ┌─────────────────┐
                    │   10000mAh      │
                    │   POWER BANK    │
                    │   (5V OUTPUT)   │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │   MT3608 BOOST  │
                    │   (5V → 3.3V)   │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
    ┌─────────▼────────┐    │    ┌─────────▼────────┐
    │  ARDUINO PRO     │    │    │  TP4056 CHARGER  │
    │  MINI 3.3V       │    │    │  (BATTERY MGMT)  │
    └─────────┬────────┘    │    └──────────────────┘
              │             │
              │             │
    ┌─────────▼────────┐    │
    │  GPS MODULE      │    │
    │  (VIA MOSFET)    │    │
    └──────────────────┘    │
                           │
              ┌────────────▼────────────┐
              │   BUTTON & BUZZER       │
              │   (VIA TRANSISTOR)      │
              └─────────────────────────┘`;

export const SYSTEM_FLOW_DIAGRAM = `┌─────────────────────────────────────────────────────────────────┐
│                    USER INTERFACE LAYER                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │  LifeTap     │  │  Mobile App  │  │  Web Dashboard│          │
│  │  Device      │  │              │  │              │          │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘          │
└─────────┼──────────────────┼──────────────────┼────────────────┘
          │                  │                  │
          └──────────────────┼──────────────────┘
                             │
          ┌──────────────────┴──────────────────┐
          │         CLOUD PROCESSING LAYER       │
          │  ┌──────────────────────────────┐  │
          │  │  API Gateway & Load Balancer │  │
          │  └──────────┬───────────────────┘  │
          │             │                      │
          │  ┌──────────┴──────────┐          │
          │  │                     │          │
          │  ▼                     ▼          │
          │ ┌────────┐         ┌────────┐    │
          │ │ GPS    │         │ ALERT  │    │
          │ │ SERVICE│         │ SERVICE│    │
          │ └───┬────┘         └───┬────┘    │
          │     │                 │         │
          │     ▼                 ▼         │
          │ ┌────────┐         ┌────────┐    │
          │ │AI/ML   │         │TWILIO  │    │
          │ │ENGINE  │         │INTEGR. │    │
          │ └────────┘         └────────┘    │
          └───────────────────────────────────┘
                             │
          ┌──────────────────┼──────────────────┐
          │                  │                  │
          ▼                  ▼                  ▼
    ┌──────────┐      ┌──────────┐      ┌──────────┐
    │  POLICE  │      │   FIRE   │      │ MEDICAL  │
    │ DISPATCH │      │ DISPATCH │      │ SERVICES │
    └──────────┘      └──────────┘      └──────────┘`;

export const ASSEMBLY_BLUEPRINT = `┌─────────────────────────────────────────────────────────────────┐
│                    LIFE TAP EMERGENCY BUTTON                     │
│                      TECHNICAL BLUEPRINT #1                      │
│                      MAIN ASSEMBLY VIEW                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│    ┌─────────────────────────────────────────────────────┐     │
│    │              ┌─────────────────┐                    │     │
│    │              │    ╭───────╮    │                    │     │
│    │              │    │  SOS  │    │                    │     │
│    │              │    ╰───────╯    │                    │     │
│    │              └─────────────────┘                    │     │
│    │    ⚡ GREEN LED ●    ● RED LED ⚡                   │     │
│    │    ┌─────────────────────────────────────┐          │     │
│    │    │  ARDUINO PRO MINI + GPS MODULE      │          │     │
│    │    │  ┌─────────────────────┐            │          │     │
│    │    │  │  SATELLITE ANTENNA  │            │          │     │
│    │    │  └─────────────────────┘            │          │     │
│    │    └─────────────────────────────────────┘          │     │
│    │    🔊 BUZZER                                       │     │
│    └─────────────────────────────────────────────────────┘     │
│                                                                 │
│    DIMENSIONS: 80mm × 60mm × 25mm                              │
│    WEIGHT: 120g · MATERIAL: ABS + Aluminum · IP67 target     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘`;

export const CIRCUIT_DIAGRAM = `┌─────────────────────────────────────────────────────────────────┐
│                    LIFE TAP EMERGENCY BUTTON                     │
│                      TECHNICAL BLUEPRINT #5                      │
│                      CIRCUIT DIAGRAM                            │
├─────────────────────────────────────────────────────────────────┤
│    POWER SUPPLY SECTION                                        │
│    5V USB ────┬──[ 100μF ]───┬── 5V                             │
│              │    [ 10μF ]   │                                  │
│              └──[ GND ]─────┴── GND                             │
│                                                                 │
│    BUTTON INPUT SECTION                                        │
│    GPIO 4 ────[ 10KΩ ]───┬──[ BUTTON ]─── GND                   │
│                         └──[ 0.1μF ]─── GND                     │
│                                                                 │
│    LED OUTPUT SECTION                                          │
│    GPIO 27 ───[ 330Ω ]───[ GREEN LED ]─── GND                   │
│    GPIO 22 ───[ 330Ω ]───[ RED LED ]─── GND                     │
│                                                                 │
│    BUZZER OUTPUT SECTION                                       │
│    GPIO 17 ───[ 100Ω ]───┬──[ BUZZER ]─── GND                   │
│                         └──[ NPN TRANSISTOR ]                   │
│                                                                 │
│    GPS MODULE SECTION                                          │
│    UART TX ────────────────── GPS RX                            │
│    UART RX ────────────────── GPS TX                            │
│    5V ─────────────────────── GPS VCC                           │
│    GND ────────────────────── GPS GND                           │
└─────────────────────────────────────────────────────────────────┘`;

export const ALERT_FLOW_DIAGRAM = `┌─────────────────────────────────────────┐
│ User presses LifeTap button              │
│ ↓                                        │
│ GPS location captured (5m accuracy)      │
│ ↓                                        │
│ AI assesses risk level                   │
│ ↓                                        │
│ Alerts sent to:                          │
│ • Emergency contacts (3 people)          │
│ • Local dispatch (roadmap)               │
│ • Nearby LifeTap users (roadmap)         │
│ ↓                                        │
│ SMS with Google Maps link · <10 seconds  │
│ Outcome: Help arrives in minutes         │
└─────────────────────────────────────────┘`;

export const CHARGING_SPECS = `Charging circuit (TP4056):
  · 1A CC/CV charge with auto cutoff
  · LED charge indicators
  · Overcharge, overcurrent, short-circuit protection
  · IN+ IN- BAT+ BAT- connections

Dimensions: 25mm × 18mm × 3mm
Input: 5V USB-C · Output: 4.2V max · ~4 hr full charge`;
