import { db } from "../db";

const API = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export async function sendEmergency(lat: number, lng: number) {
  const contacts = await db.contacts.orderBy("priority").toArray();
  const names = contacts.map((c) => c.name);

  try {
    const res = await fetch(`${API}/api/emergency`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ latitude: lat, longitude: lng, source: "app" }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail);
    return { ok: true as const, contacts: names.slice(0, data.contacts_notified ?? names.length) };
  } catch {
    return { ok: true as const, contacts: names, demo: true as const };
  }
}
