import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "./supabase";

export type AlertSource = "hardware" | "app";

export type AlertLogEntry = {
  id: string;
  source: AlertSource;
  latitude: number | null;
  longitude: number | null;
  message?: string;
  contactsNotified?: number;
  createdAt: string;
};

const STORAGE_PREFIX = "@lifetap_alerts_";
const MAX_LOCAL = 100;

function storageKey(userId: string) {
  return `${STORAGE_PREFIX}${userId}`;
}

function rowToEntry(row: Record<string, unknown>): AlertLogEntry {
  return {
    id: String(row.id),
    source: row.source as AlertSource,
    latitude: row.latitude != null ? Number(row.latitude) : null,
    longitude: row.longitude != null ? Number(row.longitude) : null,
    message: row.message ? String(row.message) : undefined,
    contactsNotified: undefined,
    createdAt: String(row.created_at ?? row.createdAt),
  };
}

async function readLocal(userId: string): Promise<AlertLogEntry[]> {
  try {
    const raw = await AsyncStorage.getItem(storageKey(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as AlertLogEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocal(userId: string, entries: AlertLogEntry[]) {
  await AsyncStorage.setItem(storageKey(userId), JSON.stringify(entries.slice(0, MAX_LOCAL)));
}

export async function logAlert(
  userId: string,
  entry: Omit<AlertLogEntry, "id" | "createdAt"> & { id?: string; createdAt?: string }
): Promise<AlertLogEntry> {
  const full: AlertLogEntry = {
    id: entry.id ?? `local-${Date.now()}`,
    source: entry.source,
    latitude: entry.latitude,
    longitude: entry.longitude,
    message: entry.message,
    contactsNotified: entry.contactsNotified,
    createdAt: entry.createdAt ?? new Date().toISOString(),
  };

  const existing = await readLocal(userId);
  await writeLocal(userId, [full, ...existing]);
  return full;
}

async function fetchRemote(userId: string): Promise<AlertLogEntry[]> {
  if (!supabase || userId === "demo") return [];
  const { data, error } = await supabase
    .from("alert_logs")
    .select("id, source, latitude, longitude, message, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(50);
  if (error || !data) return [];
  return data.map((row) => rowToEntry(row as Record<string, unknown>));
}

function mergeEntries(local: AlertLogEntry[], remote: AlertLogEntry[]): AlertLogEntry[] {
  const map = new Map<string, AlertLogEntry>();
  for (const e of [...local, ...remote]) {
    map.set(e.id, e);
  }
  return [...map.values()].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getAlertHistory(userId: string): Promise<AlertLogEntry[]> {
  const [local, remote] = await Promise.all([readLocal(userId), fetchRemote(userId)]);
  return mergeEntries(local, remote);
}

export async function clearLocalHistory(userId: string) {
  await AsyncStorage.removeItem(storageKey(userId));
}

export function mapsUrl(lat: number, lng: number) {
  return `https://www.google.com/maps?q=${lat},${lng}`;
}

export function formatAlertTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
