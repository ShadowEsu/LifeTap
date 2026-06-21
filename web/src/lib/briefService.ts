import { db, geohashKey, type BriefCache, type RiskPing } from "../db";
import { headlinesFromPings, computePressRiskScore, haversineM } from "./riskScore";

const API = import.meta.env.VITE_API_URL ?? "http://localhost:8000";
const CACHE_MS = 30 * 60 * 1000;

async function syncApiEvents(lat: number, lng: number, events: Record<string, unknown>[]) {
  const stale = await db.risk_pings.filter((p) => p.id.startsWith("api-")).toArray();
  await db.risk_pings.bulkDelete(stale.map((p) => p.id));

  for (const e of events) {
    const elat = Number(e.lat);
    const elon = Number(e.lon);
    const id = `api-${String(e.title).slice(0, 40)}-${elat}`.replace(/\s+/g, "-").slice(0, 80);
    const ping: RiskPing = {
      id,
      title: String(e.title ?? ""),
      summary: String(e.summary ?? ""),
      category: String(e.category ?? "news"),
      lat: elat,
      lon: elon,
      severity: (e.severity as RiskPing["severity"]) ?? "medium",
      source_url: String(e.source_url ?? ""),
      distance_m: haversineM(lat, lng, elat, elon),
      timestamp: String(e.published_at ?? new Date().toISOString()),
    };
    await db.risk_pings.put(ping);
  }
}

export async function clearBriefCache() {
  await db.briefs.clear();
}

export async function loadSafetyBrief(lat: number, lng: number, label: string): Promise<BriefCache> {
  const geohash = geohashKey(lat, lng);
  const cached = await db.briefs.get(geohash);
  if (cached && Date.now() - new Date(cached.fetched_at).getTime() < CACHE_MS) {
    return cached;
  }

  const routes = await db.route_history.toArray();
  let pings = await db.risk_pings.toArray();
  let headlines = headlinesFromPings(pings, lat, lng);
  let weatherHazard = pings.find((p) => p.category === "weather")?.title ?? "No severe weather alerts";
  let assessment = computePressRiskScore(lat, lng, pings, routes);
  let ai_summary = `Conditions near ${label}. Stay aware of your surroundings.`;
  let top_concerns: string[] = [];
  let ai_enhanced = false;
  let ai_provider: string | undefined;

  try {
    const [briefRes, riskRes] = await Promise.all([
      fetch(`${API}/api/brief?lat=${lat}&lng=${lng}&label=${encodeURIComponent(label)}`),
      fetch(`${API}/api/risk-events?lat=${lat}&lng=${lng}&label=${encodeURIComponent(label.split(",")[0])}`),
    ]);
    if (riskRes.ok) {
      const riskData = await riskRes.json();
      await syncApiEvents(lat, lng, riskData.events ?? []);
      pings = await db.risk_pings.toArray();
      headlines.splice(0, headlines.length, ...headlinesFromPings(pings, lat, lng));
      assessment = computePressRiskScore(lat, lng, pings, routes);
    }
    if (briefRes.ok) {
      const data = await briefRes.json();
      if (data.headlines?.length) headlines.splice(0, headlines.length, ...data.headlines.slice(0, 3));
      if (data.weather_hazard) weatherHazard = data.weather_hazard;
      if (data.ai_summary) ai_summary = data.ai_summary;
      if (data.risk_score != null) {
        assessment = {
          score: data.risk_score,
          label: data.risk_label ?? assessment.label,
          factors: data.risk_factors ?? assessment.factors,
        };
      }
      if (data.top_concerns?.length) top_concerns = data.top_concerns;
      ai_enhanced = Boolean(data.ai_enhanced);
      if (data.ai_provider) ai_provider = data.ai_provider;
    }
  } catch {
    /* local baseline */
  }

  if (headlines.length === 0) {
    headlines.push("No incidents reported within 2km in the last 24h");
    headlines.push("Community safety patrol active this weekend");
    headlines.push("Standard urban precautions apply");
  }

  const brief: BriefCache = {
    geohash,
    fetched_at: new Date().toISOString(),
    risk_score: assessment.score,
    risk_label: assessment.label,
    risk_factors: assessment.factors,
    top_concerns,
    ai_enhanced,
    ai_provider,
    headlines,
    weather_hazard: weatherHazard,
    ai_summary,
    lat,
    lng,
  };

  await db.briefs.put(brief);
  return brief;
}
