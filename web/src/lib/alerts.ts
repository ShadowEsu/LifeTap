export type AlertSource = "app" | "hardware";

export type AlertEntry = {
  id: string;
  source: AlertSource;
  latitude: number | null;
  longitude: number | null;
  contactsNotified?: number;
  createdAt: string;
};

const KEY = "lifetap_alert_history";

export function getAlerts(): AlertEntry[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as AlertEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function logAlert(
  entry: Omit<AlertEntry, "id" | "createdAt"> & { id?: string; createdAt?: string }
): AlertEntry {
  const full: AlertEntry = {
    id: entry.id ?? `alert-${Date.now()}`,
    source: entry.source,
    latitude: entry.latitude,
    longitude: entry.longitude,
    contactsNotified: entry.contactsNotified,
    createdAt: entry.createdAt ?? new Date().toISOString(),
  };
  const next = [full, ...getAlerts()].slice(0, 100);
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("lifetap-alerts-updated"));
  return full;
}

export function clearAlerts() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("lifetap-alerts-updated"));
}

export function formatTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function mapsLink(lat: number, lng: number) {
  return `https://www.google.com/maps?q=${lat},${lng}`;
}
