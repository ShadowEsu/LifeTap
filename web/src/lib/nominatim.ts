export type PlaceResult = {
  lat: number;
  lng: number;
  label: string;
  place_id: string;
};

export async function searchPlaces(query: string): Promise<PlaceResult[]> {
  if (!query.trim() || query.length < 2) return [];
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) return [];
  const data = (await res.json()) as Array<{
    lat: string;
    lon: string;
    display_name: string;
    place_id: number;
  }>;
  return data.map((r) => ({
    lat: parseFloat(r.lat),
    lng: parseFloat(r.lon),
    label: r.display_name,
    place_id: String(r.place_id),
  }));
}

export async function reverseGeocode(lat: number, lng: number): Promise<string> {
  const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) return "Current location";
  const data = await res.json();
  return data.address?.city ?? data.address?.town ?? data.display_name?.split(",")[0] ?? "Current location";
}
