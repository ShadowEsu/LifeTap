import { db, seedDemoRiskPings, seedDefaultContacts, type RiskPing } from "../db";
import { loadSafetyBrief } from "./briefService";
import { reverseGeocode } from "./nominatim";

const DEFAULT = { lat: 37.8719, lng: -122.2585, city: "Berkeley, CA" };

function geoTimeout(ms: number): Promise<GeolocationPosition | null> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }
    const t = setTimeout(() => resolve(null), ms);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        clearTimeout(t);
        resolve(p);
      },
      () => {
        clearTimeout(t);
        resolve(null);
      },
      { enableHighAccuracy: false, timeout: ms, maximumAge: 60000 }
    );
  });
}

export async function bootstrapDashboard(
  setGeo: (g: Partial<{ lat: number; lng: number; accuracy: number | null; city: string; lastSync: string | null }>) => void,
  setRiskPings: (p: RiskPing[]) => void,
  setBrief: (b: Awaited<ReturnType<typeof loadSafetyBrief>>) => void,
  setBriefLoading: (v: boolean) => void
) {
  await seedDefaultContacts();
  await seedDemoRiskPings(DEFAULT.lat, DEFAULT.lng);

  setBriefLoading(true);
  try {
    setGeo({ ...DEFAULT, lastSync: new Date().toISOString() });
    setRiskPings(await db.risk_pings.toArray());
    setBrief(await loadSafetyBrief(DEFAULT.lat, DEFAULT.lng, DEFAULT.city));
  } finally {
    setBriefLoading(false);
  }

  const pos = await geoTimeout(5000);
  if (!pos) return;

  const lat = pos.coords.latitude;
  const lng = pos.coords.longitude;
  let city = DEFAULT.city;
  try {
    city = await Promise.race([
      reverseGeocode(lat, lng),
      new Promise<string>((r) => setTimeout(() => r(DEFAULT.city), 3000)),
    ]);
  } catch {
    /* keep default city label */
  }

  await seedDemoRiskPings(lat, lng);
  setGeo({ lat, lng, accuracy: pos.coords.accuracy, city, lastSync: new Date().toISOString() });
  setRiskPings(await db.risk_pings.toArray());

  setBriefLoading(true);
  try {
    setBrief(await loadSafetyBrief(lat, lng, city));
  } finally {
    setBriefLoading(false);
  }
}
