export type SafetyBrief = {
  label: string;
  crimeScore: number;
  crimeLabel: string;
  disasters: { type: string; title: string; severity: string }[];
  news: { title: string; source: string }[];
  summary: string;
  panicProbability: number;
  riskLabel: string;
  isDemo: boolean;
  updatedAt: string;
};

function riskLabel(score: number): string {
  if (score < 25) return "Low risk";
  if (score < 50) return "Moderate — stay aware";
  if (score < 75) return "Elevated — stay alert";
  return "High — consider extra caution";
}

function demoBrief(lat: number, lng: number, label: string): SafetyBrief {
  const hash = Math.abs(Math.sin(lat * 12.9898 + lng * 78.233) * 43758.5453) % 1;
  const crimeScore = Math.round(20 + hash * 55);
  const panicProbability = Math.round(
    crimeScore * 0.4 + (hash > 0.7 ? 25 : 10) + (label.includes("downtown") ? 15 : 0)
  );

  return {
    label,
    crimeScore,
    crimeLabel:
      crimeScore < 35
        ? "Below average crime index for this area"
        : crimeScore < 60
          ? "Average crime — typical urban precautions apply"
          : "Above average — avoid isolated areas at night",
    disasters:
      hash > 0.85
        ? [{ type: "weather", title: "Heat advisory in effect", severity: "Moderate" }]
        : [],
    news: [
      { title: "City council approves new street lighting program", source: "Local News (demo)" },
      { title: "Community safety walk scheduled this weekend", source: "Neighborhood (demo)" },
      { title: "Transit delays expected due to road work", source: "Transit (demo)" },
    ],
    summary: `Evening in ${label} — moderate foot traffic expected. ${
      crimeScore > 50
        ? "Recent property crime reports near parking areas — lock vehicles and stay in well-lit paths."
        : "No major incidents reported recently."
    } ${hash > 0.85 ? "Active weather advisory — stay hydrated." : "No active weather alerts."}`,
    panicProbability: Math.min(95, panicProbability),
    riskLabel: riskLabel(panicProbability),
    isDemo: true,
    updatedAt: new Date().toISOString(),
  };
}

async function fetchEarthquakes(lat: number, lng: number) {
  try {
    const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&latitude=${lat}&longitude=${lng}&maxradiuskm=80&minmagnitude=2.5&limit=5`;
    const res = await fetch(url);
    const data = await res.json();
    return (data.features ?? []).map((f: { properties: { mag: number; place: string; title: string } }) => ({
      type: "earthquake",
      title: `M${f.properties.mag?.toFixed(1)} — ${f.properties.place}`,
      severity: f.properties.mag >= 4 ? "High" : "Low",
    }));
  } catch {
    return [];
  }
}

async function fetchNews(label: string) {
  const key = process.env.EXPO_PUBLIC_NEWS_API_KEY;
  if (!key) return null;
  try {
    const q = encodeURIComponent(label.split(",")[0] || "local safety");
    const res = await fetch(
      `https://newsapi.org/v2/everything?q=${q}&sortBy=publishedAt&pageSize=5&language=en&apiKey=${key}`
    );
    const data = await res.json();
    return (data.articles ?? []).map((a: { title: string; source: { name: string } }) => ({
      title: a.title,
      source: a.source?.name ?? "News",
    }));
  } catch {
    return null;
  }
}

function buildSummary(label: string, crimeScore: number, disasters: SafetyBrief["disasters"], isDemo: boolean) {
  const parts = [`Current conditions near ${label}.`];
  if (crimeScore >= 60) parts.push("Crime index is elevated for this area.");
  else if (crimeScore >= 40) parts.push("Crime levels are typical for an urban area.");
  else parts.push("Crime index is relatively low.");
  if (disasters.length) parts.push(`${disasters.length} active hazard alert(s) nearby.`);
  else parts.push("No major natural hazard alerts within 50 mi.");
  if (isDemo) parts.push("(Summary uses demo crime data — configure APIs for live intel.)");
  return parts.join(" ");
}

async function fetchAiSummary(
  label: string,
  crimeScore: number,
  crimeLabel: string,
  disasters: SafetyBrief["disasters"],
  news: SafetyBrief["news"],
  panicProbability: number
): Promise<string | null> {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL;
  if (!apiUrl) return null;
  try {
    const res = await fetch(`${apiUrl}/api/safety-summary`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label,
        crime_score: crimeScore,
        crime_label: crimeLabel,
        disasters,
        news,
        panic_probability: panicProbability,
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.summary ?? null;
  } catch {
    return null;
  }
}

export async function fetchSafetyBrief(
  lat: number,
  lng: number,
  label: string
): Promise<SafetyBrief> {
  const disasters = await fetchEarthquakes(lat, lng);
  const newsFromApi = await fetchNews(label);
  const hasLiveNews = Boolean(newsFromApi?.length);
  const hasOnlyDemoCrime = !process.env.EXPO_PUBLIC_SPOTCRIME_API_KEY;

  if (hasOnlyDemoCrime && !hasLiveNews && disasters.length === 0) {
    return demoBrief(lat, lng, label);
  }

  const base = demoBrief(lat, lng, label);
  const crimeScore = base.crimeScore;
  const panicProbability = Math.min(
    95,
    Math.round(crimeScore * 0.35 + disasters.length * 12 + (hasLiveNews ? 5 : 0))
  );

  const aiSummary = await fetchAiSummary(
    label,
    crimeScore,
    base.crimeLabel,
    disasters,
    newsFromApi ?? base.news,
    panicProbability
  );

  return {
    label,
    crimeScore,
    crimeLabel: base.crimeLabel,
    disasters,
    news: newsFromApi ?? base.news,
    summary: aiSummary ?? buildSummary(label, crimeScore, disasters, hasOnlyDemoCrime),
    panicProbability,
    riskLabel: riskLabel(panicProbability),
    isDemo: hasOnlyDemoCrime && !aiSummary,
    updatedAt: new Date().toISOString(),
  };
}

export async function geocodeSearch(query: string): Promise<{ lat: number; lng: number; label: string } | null> {
  const key = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!key) {
    return { lat: 37.8719, lng: -122.2585, label: `${query} (demo — add Google Maps API key)` };
  }
  try {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(query)}&key=${key}`;
    const res = await fetch(url);
    const data = await res.json();
    const result = data.results?.[0];
    if (!result) return null;
    return {
      lat: result.geometry.location.lat,
      lng: result.geometry.location.lng,
      label: result.formatted_address,
    };
  } catch {
    return null;
  }
}
