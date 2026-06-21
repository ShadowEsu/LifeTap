import Dexie, { type Table } from "dexie";

export type PressRecord = {
  id: string;
  timestamp: string;
  latitude: number;
  longitude: number;
  accuracy: number | null;
  duration_held_ms: number;
  cancelled: boolean;
  fired: boolean;
  battery_pct: number | null;
  network_type: string | null;
  contacts_notified?: number;
};

export type RouteRecord = {
  id: string;
  timestamp: string;
  destination_label: string;
  start_lat: number;
  start_lng: number;
  end_lat: number;
  end_lng: number;
  time_of_day: string;
  brief_generated: boolean;
};

export type RiskPing = {
  id: string;
  title: string;
  summary: string;
  category: string;
  lat: number;
  lon: number;
  severity: "low" | "medium" | "high";
  source_url: string;
  distance_m: number;
  timestamp: string;
};

export type ContactRecord = {
  id: string;
  name: string;
  phone: string;
  relation: string;
  priority: number;
};

export type BriefCache = {
  geohash: string;
  fetched_at: string;
  risk_score: number;
  risk_label?: string;
  risk_factors?: { key: string; value: string }[];
  top_concerns?: string[];
  ai_enhanced?: boolean;
  ai_provider?: string;
  headlines: string[];
  weather_hazard: string;
  ai_summary: string;
  lat: number;
  lng: number;
};

export class LifeTapDB extends Dexie {
  presses!: Table<PressRecord, string>;
  route_history!: Table<RouteRecord, string>;
  risk_pings!: Table<RiskPing, string>;
  contacts!: Table<ContactRecord, string>;
  briefs!: Table<BriefCache, string>;

  constructor() {
    super("lifetap_v2");
    this.version(1).stores({
      presses: "id, timestamp, cancelled, fired",
      route_history: "id, timestamp",
      risk_pings: "id, timestamp, category",
      contacts: "id, priority",
      briefs: "geohash, fetched_at",
    });
  }
}

export const db = new LifeTapDB();

export function geohashKey(lat: number, lng: number, precision = 3) {
  return `${lat.toFixed(precision)},${lng.toFixed(precision)}`;
}

export async function seedDemoRiskPings(lat: number, lng: number) {
  const count = await db.risk_pings.count();
  if (count > 0) return;

  const now = Date.now();
  const demos: Omit<RiskPing, "id">[] = [
    {
      title: "Vehicle break-in reported",
      summary: "Parking garage near downtown",
      category: "theft",
      lat: lat + 0.004,
      lon: lng + 0.003,
      severity: "medium",
      source_url: "https://example.com/demo",
      distance_m: 420,
      timestamp: new Date(now - 3600000).toISOString(),
    },
    {
      title: "Heat advisory",
      summary: "NOAA severe weather watch",
      category: "weather",
      lat: lat + 0.002,
      lon: lng - 0.001,
      severity: "low",
      source_url: "https://weather.gov",
      distance_m: 800,
      timestamp: new Date(now - 7200000).toISOString(),
    },
  ];

  await db.risk_pings.bulkAdd(demos.map((d, i) => ({ ...d, id: `demo-${i}` })));
}

export async function seedDefaultContacts() {
  const count = await db.contacts.count();
  if (count > 0) return;
  await db.contacts.add({
    id: "1",
    name: "Emergency Contact",
    phone: "+15555555555",
    relation: "Family",
    priority: 1,
  });
}
