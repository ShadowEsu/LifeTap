import type { PressRecord, RiskPing, RouteRecord } from "../db";

function haversineM(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const SEV_WEIGHT = { low: 1.5, medium: 4, high: 8 };
const BASELINE = 6;

export type RiskFactor = { key: string; value: string };

export function computePressRiskScore(
  lat: number,
  lng: number,
  pings: RiskPing[],
  _routes: RouteRecord[],
  hour = new Date().getHours(),
  homeLat = 37.8719,
  homeLng = -122.2585
): { score: number; label: string; factors: RiskFactor[] } {
  const nearby = pings.filter((p) => haversineM(lat, lng, p.lat, p.lon) <= 2000);

  let eventScore = 0;
  for (const p of nearby) {
    const ageH = (Date.now() - new Date(p.timestamp).getTime()) / 3600000;
    if (ageH > 72) continue;
    const recency = Math.max(0.15, 1 - ageH / 72);
    eventScore += SEV_WEIGHT[p.severity] * recency;
  }

  let timeScore = 0;
  let timeLabel = `${String(hour).padStart(2, "0")}:00`;
  if (hour >= 22 || hour < 5) {
    timeScore = 8;
    timeLabel = "late night";
  } else if (hour >= 20 || hour < 7) {
    timeScore = 4;
    timeLabel = "evening";
  }

  const distHome = haversineM(lat, lng, homeLat, homeLng);
  const awayScore = distHome > 3000 ? 6 : distHome > 1500 ? 3 : 0;

  const raw = BASELINE + eventScore * 1.8 + timeScore + awayScore;
  const score = Math.min(100, Math.max(0, Math.round(raw)));

  const label = score < 25 ? "low risk" : score < 45 ? "moderate" : score < 65 ? "elevated" : "high";
  const density =
    eventScore > 12 ? "elevated" : eventScore > 5 ? "moderate" : nearby.length ? "low" : "low";

  const weatherPing = nearby.find((p) => p.category === "weather");
  const factors: RiskFactor[] = [
    { key: "incident density", value: density },
    { key: "time of day", value: timeLabel },
    { key: "distance from home", value: `${(distHome / 1000).toFixed(1)} km` },
    { key: "weather", value: weatherPing ? weatherPing.title.slice(0, 40) : "clear · monitored" },
  ];

  return { score, label, factors };
}

export function headlinesFromPings(pings: RiskPing[], lat: number, lng: number): string[] {
  return pings
    .map((p) => ({ ...p, d: haversineM(lat, lng, p.lat, p.lon) }))
    .filter((p) => p.d <= 2000)
    .sort((a, b) => a.d - b.d)
    .slice(0, 3)
    .map((p) => `${p.title} (${Math.round(p.d)}m away)`);
}

export function groupByDay<T extends { timestamp: string }>(items: T[]) {
  const groups: Record<string, T[]> = {};
  for (const item of items) {
    const day = new Date(item.timestamp).toLocaleDateString(undefined, {
      weekday: "long",
      month: "short",
      day: "numeric",
    });
    if (!groups[day]) groups[day] = [];
    groups[day].push(item);
  }
  return Object.entries(groups).sort(
    (a, b) => new Date(b[1][0].timestamp).getTime() - new Date(a[1][0].timestamp).getTime()
  );
}

export type TimelineItem =
  | { type: "press"; data: PressRecord }
  | { type: "route"; data: RouteRecord }
  | { type: "risk"; data: RiskPing };

export function buildTimeline(
  presses: PressRecord[],
  routes: RouteRecord[],
  risks: RiskPing[]
): [string, TimelineItem[]][] {
  const all: TimelineItem[] = [
    ...presses.map((p) => ({ type: "press" as const, data: p, ts: p.timestamp })),
    ...routes.map((r) => ({ type: "route" as const, data: r, ts: r.timestamp })),
    ...risks.map((r) => ({ type: "risk" as const, data: r, ts: r.timestamp })),
  ]
    .sort((a, b) => new Date(b.ts).getTime() - new Date(a.ts).getTime())
    .map(({ ts: _, ...rest }) => rest);

  const groups: Record<string, TimelineItem[]> = {};
  for (const item of all) {
    const ts =
      item.type === "press"
        ? item.data.timestamp
        : item.type === "route"
          ? item.data.timestamp
          : item.data.timestamp;
    const day = new Date(ts).toLocaleDateString(undefined, {
      weekday: "long",
      month: "short",
      day: "numeric",
    });
    if (!groups[day]) groups[day] = [];
    groups[day].push(item);
  }
  return Object.entries(groups);
}

function haversineMForSync(lat1: number, lon1: number, lat2: number, lon2: number) {
  return haversineM(lat1, lon1, lat2, lon2);
}

export { haversineMForSync as haversineM };
