import { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  Pressable,
  Alert,
} from "react-native";
import { useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/lib/auth";
import { AlertHistoryItem } from "@/components/AlertHistoryItem";
import {
  AlertLogEntry,
  clearLocalHistory,
  getAlertHistory,
  logAlert,
} from "@/lib/alertHistory";
import { colors, spacing } from "@/constants/theme";

export default function HistoryScreen() {
  const { session } = useAuth();
  const userId = session?.user?.id ?? "demo";
  const [entries, setEntries] = useState<AlertLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "app" | "hardware">("all");

  const load = useCallback(async () => {
    setLoading(true);
    const data = await getAlertHistory(userId);
    setEntries(data);
    setLoading(false);
  }, [userId]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const filtered = entries.filter((e) => filter === "all" || e.source === filter);

  const addDemoHardware = async () => {
    await logAlert(userId, {
      source: "hardware",
      latitude: 37.8719,
      longitude: -122.2585,
      message: "Demo hardware alert from Arduino + Pi",
    });
    await load();
  };

  const onClear = () => {
    Alert.alert("Clear local history?", "Remote Supabase logs are kept.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear",
        style: "destructive",
        onPress: async () => {
          await clearLocalHistory(userId);
          await load();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.filters}>
        {(["all", "app", "hardware"] as const).map((f) => (
          <Pressable
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.chip, filter === f && styles.chipActive]}
          >
            <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>
              {f === "all" ? "All" : f === "app" ? "App" : "Hardware"}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <AlertHistoryItem entry={item} />}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.accent} />
        }
        ListEmptyComponent={
          !loading ? (
            <View style={styles.empty}>
              <Ionicons name="time-outline" size={48} color={colors.textDim} />
              <Text style={styles.emptyTitle}>No alerts yet</Text>
              <Text style={styles.emptySub}>
                Hold the LifeTap button on the Map tab or press the physical Arduino button.
                Every alert is logged here with time and location.
              </Text>
              <Pressable style={styles.demoBtn} onPress={addDemoHardware}>
                <Text style={styles.demoBtnText}>Add demo hardware alert</Text>
              </Pressable>
            </View>
          ) : null
        }
        ListFooterComponent={
          entries.length > 0 ? (
            <Pressable style={styles.clearBtn} onPress={onClear}>
              <Text style={styles.clearText}>Clear local history</Text>
            </Pressable>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  filters: {
    flexDirection: "row",
    gap: 8,
    padding: spacing.md,
    paddingBottom: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.accentSoft, borderColor: "rgba(255,71,87,0.35)" },
  chipText: { color: colors.textMuted, fontSize: 13, fontWeight: "600" },
  chipTextActive: { color: colors.accent },
  list: { padding: spacing.md, paddingTop: 4, gap: 12, flexGrow: 1 },
  empty: { alignItems: "center", padding: spacing.xl, gap: 12, marginTop: 40 },
  emptyTitle: { color: colors.text, fontSize: 18, fontWeight: "700" },
  emptySub: { color: colors.textMuted, fontSize: 14, textAlign: "center", lineHeight: 21 },
  demoBtn: {
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  demoBtnText: { color: colors.teal, fontWeight: "600", fontSize: 13 },
  clearBtn: { alignItems: "center", paddingVertical: spacing.lg },
  clearText: { color: colors.textDim, fontSize: 13 },
});
