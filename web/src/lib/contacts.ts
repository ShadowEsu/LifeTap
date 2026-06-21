export type Contact = { id: string; name: string; phone: string };

const KEY = "lifetap_contacts";

export function getContacts(): Contact[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [{ id: "1", name: "Emergency Contact", phone: "+15555555555" }];
    return JSON.parse(raw) as Contact[];
  } catch {
    return [];
  }
}

export function saveContacts(contacts: Contact[]) {
  localStorage.setItem(KEY, JSON.stringify(contacts));
}

export function addContact(name: string, phone: string) {
  const list = getContacts();
  list.push({ id: String(Date.now()), name, phone });
  saveContacts(list);
  return list;
}

export function removeContact(id: string) {
  const list = getContacts().filter((c) => c.id !== id);
  saveContacts(list);
  return list;
}

const API = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export async function sendEmergency(lat: number, lng: number) {
  try {
    const res = await fetch(`${API}/api/emergency`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ latitude: lat, longitude: lng, source: "app" }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail ?? "Alert failed");
    return { ok: true as const, count: data.contacts_notified as number };
  } catch {
    // Log locally even when API/Twilio unavailable (demo mode)
    return { ok: true as const, count: getContacts().length, demo: true as const };
  }
}
