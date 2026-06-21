import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";
import { useAuth } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase";
import { colors, spacing } from "@/constants/theme";

export default function SettingsScreen() {
  const { signOut, demoMode, session } = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.label}>Account</Text>
        <Text style={styles.value}>{session?.user?.email ?? "Demo user"}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Alert history</Text>
        <Text style={styles.value}>
          Every LifeTap hold and hardware panic press is saved on the History tab — locally and in Supabase when configured.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Hardware base station</Text>
        <Text style={styles.value}>
          Arduino Uno + Pi 3 — SMS via Twilio when physical button is pressed
        </Text>
        <Text style={styles.sub}>Status: runs independently of this app</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>App alerts</Text>
        <Text style={styles.value}>
          In-app LifeTap button sends SMS through the API server ({process.env.EXPO_PUBLIC_API_URL ?? "localhost:8000"})
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Configuration</Text>
        <Text style={styles.sub}>
          Supabase: {isSupabaseConfigured ? "Connected" : "Not configured (demo mode)"}
        </Text>
        <Text style={styles.sub}>
          Google Maps: {process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY ? "Configured" : "Add EXPO_PUBLIC_GOOGLE_MAPS_API_KEY"}
        </Text>
      </View>

      {demoMode && (
        <Text style={styles.demo}>
          Running in demo mode. Copy mobile/.env.example to mobile/.env and add your keys.
        </Text>
      )}

      <Pressable
        style={styles.signOut}
        onPress={async () => {
          await signOut();
          router.replace("/(auth)/login");
        }}
      >
        <Text style={styles.signOutText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: spacing.md, gap: spacing.md },
  section: {
    backgroundColor: colors.bgCard,
    borderRadius: 14,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 6,
  },
  label: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  value: { color: colors.text, fontSize: 15, lineHeight: 22 },
  sub: { color: colors.textMuted, fontSize: 13 },
  demo: { color: colors.warn, fontSize: 13, lineHeight: 20 },
  signOut: {
    marginTop: "auto",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.md,
    alignItems: "center",
  },
  signOutText: { color: colors.accent, fontWeight: "600" },
});
