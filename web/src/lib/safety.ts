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
};

function riskLabel(score: number) {
  if (score < 25) return "Low risk";
  if (score < 50) return "Moderate — stay aware";
  if (score < 75) return "Elevated — stay alert";
  return "High — consider extra caution";
}

function demoBrief(lat: number, lng: number, label: string): SafetyBrief {
  const hash = Math.abs(Math.sin(lat * 12.9898 + lng * 78.233) * 43758.5453) % 1;
  const crimeScore = Math.round(20 + hash * 55);
  const panicProbability = Math.min(95, Math.round(crimeScore * 0.4 + (hash > 0.7 ? 20 : 8)));

  return {
    label,
    crimeScore,
    crimeLabel:
      crimeScore < 35 ? "Below average for area" : crimeScore < 60 ? "Typical urban levels" : "Above average",
    disasters:
      hash > 0.88 ? [{ type: "weather", title: "Heat advisory nearby", severity: "Moderate" }] : [],
    news: [
      { title: "Street lighting upgrade approved downtown", source: "Local News" },
      { title: "Community safety walk this weekend", source: "Neighborhood" },
    ],
    summary: `Conditions near ${label}. ${
      crimeScore > 50
        ? "Recent property crime near parking — stay in well-lit areas."
        : "No major incidents reported recently."
    }`,
    panicProbability,
    riskLabel: riskLabel(panicProbability),
    isDemo: true,
  };
}

async function fetchEarthquakes(lat: number, lng: number) {
  try {
    const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&latitude=${lat}&longitude=${lng}&maxradiuskm=80&minmagnitude=2.5&limit=3`;
    const res = await fetch(url);
    const data = await res.json();
    return (data.features ?? []).map(
      (f: { properties: { mag: number; place: string } }) => ({
        type: "earthquake",
        title: `M${f.properties.mag?.toFixed(1)} — ${f.properties.place}`,
        severity: f.properties.mag >= 4 ? "High" : "Low",
      })
    );
  } catch {
    return [];
  }
}

const API = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export async function fetchSafetyBrief(lat: number, lng: number, label: string): Promise<SafetyBrief> {
  const base = demoBrief(lat, lng, label);
  const disasters = await fetchEarthquakes(lat, lng);
  const panicProbability = Math.min(95, base.panicProbability + disasters.length * 8);

  let summary = base.summary;
  try {
    const res = await fetch(`${API}/api/safety-summary`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label,
        crime_score: base.crimeScore,
        crime_label: base.crimeLabel,
        disasters,
        news: base.news,
        panic_probability: panicProbability,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.summary) summary = data.summary;
    }
  } catch {
    /* use local summary */
  }

  return {
    ...base,
    disasters,
    summary,
    panicProbability,
    riskLabel: riskLabel(panicProbability),
    isDemo: !import.meta.env.VITE_API_URL,
  };
}

export async function geocodeSearch(query: string): Promise<{ lat: number; lng: number; label: string } | null> {
  const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!key) {
    return { lat: 37.8719, lng: -122.2585, label: `${query} (Berkeley demo)` };
  }
  try {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(query)}&key=${key}`;
    const res = await fetch(url);
    const data = await res.json();
    const r = data.results?.[0];
    if (!r) return null;
    return { lat: r.geometry.location.lat, lng: r.geometry.location.lng, label: r.formatted_address };
  } catch {
    return null;
  }
}
