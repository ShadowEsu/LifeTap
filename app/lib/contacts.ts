import { supabase } from "./supabase";
import { logAlert } from "./alertHistory";

export type EmergencyContact = {
  id: string;
  name: string;
  phone: string;
};

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:8000";

export async function getContacts(userId: string): Promise<EmergencyContact[]> {
  if (!supabase) {
    return [{ id: "1", name: "Demo Contact", phone: "+15555555555" }];
  }
  const { data, error } = await supabase
    .from("emergency_contacts")
    .select("id, name, phone")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function addContact(userId: string, name: string, phone: string) {
  if (!supabase) return;
  const { error } = await supabase.from("emergency_contacts").insert({ user_id: userId, name, phone });
  if (error) throw error;
}

export async function deleteContact(id: string) {
  if (!supabase) return;
  const { error } = await supabase.from("emergency_contacts").delete().eq("id", id);
  if (error) throw error;
}

type AlertOptions = {
  token?: string;
  userId?: string;
};

export async function sendEmergencyAlert(
  latitude: number,
  longitude: number,
  options?: AlertOptions | string
): Promise<{ success: boolean; contacts_notified?: number; error?: string }> {
  const token = typeof options === "string" ? options : options?.token;
  const userId = typeof options === "string" ? "demo" : options?.userId ?? "demo";

  const record = async (contactsNotified?: number) => {
    await logAlert(userId, {
      source: "app",
      latitude,
      longitude,
      contactsNotified,
    });
  };

  try {
    const res = await fetch(`${API_URL}/api/emergency`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ latitude, longitude, source: "app" }),
    });
    const data = await res.json();
    if (!res.ok) {
      if (!supabase) {
        await record(1);
        return { success: true, contacts_notified: 1 };
      }
      return { success: false, error: data.detail ?? "Alert failed" };
    }
    await record(data.contacts_notified);
    return data;
  } catch (e) {
    if (!supabase) {
      await record(1);
      return { success: true, contacts_notified: 1 };
    }
    return { success: false, error: e instanceof Error ? e.message : "Network error" };
  }
}
