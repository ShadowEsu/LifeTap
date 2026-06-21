import { View, Text, Pressable, StyleSheet, Linking } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AlertLogEntry, formatAlertTime, mapsUrl } from "@/lib/alertHistory";
import { GlassCard } from "@/components/GlassCard";
import { colors, spacing, radius } from "@/constants/theme";

type Props = {
  entry: AlertLogEntry;
};

export function AlertHistoryItem({ entry }: Props) {
  const isHardware = entry.source === "hardware";
  const hasCoords = entry.latitude != null && entry.longitude != null;

  const openMap = () => {
    if (!hasCoords) return;
    Linking.openURL(mapsUrl(entry.latitude!, entry.longitude!));
  };

  return (
    <GlassCard style={styles.card}>
      <View style={styles.top}>
        <View style={[styles.badge, isHardware ? styles.badgeHw : styles.badgeApp]}>
          <Ionicons
            name={isHardware ? "hardware-chip-outline" : "phone-portrait-outline"}
            size={12}
            color={isHardware ? colors.blue : colors.purple}
          />
          <Text style={[styles.badgeText, isHardware ? styles.badgeTextHw : styles.badgeTextApp]}>
            {isHardware ? "Hardware" : "App"}
          </Text>
        </View>
        <Text style={styles.time}>{formatAlertTime(entry.createdAt)}</Text>
      </View>

      <Text style={styles.title}>
        {isHardware ? "Physical panic button" : "LifeTap hold-to-alert"}
      </Text>

      {hasCoords ? (
        <Pressable onPress={openMap} style={styles.locationRow}>
          <Ionicons name="location" size={14} color={colors.teal} />
          <Text style={styles.coords}>
            {entry.latitude!.toFixed(5)}, {entry.longitude!.toFixed(5)}
          </Text>
          <Ionicons name="open-outline" size={14} color={colors.textDim} />
        </Pressable>
      ) : (
        <Text style={styles.noGps}>No GPS fix at time of alert</Text>
      )}

      {entry.contactsNotified != null && entry.contactsNotified > 0 && (
        <Text style={styles.meta}>
          {entry.contactsNotified} contact{entry.contactsNotified === 1 ? "" : "s"} notified via SMS
        </Text>
      )}
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, gap: 8 },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  badgeHw: { backgroundColor: "rgba(59,130,246,0.12)", borderColor: "rgba(59,130,246,0.3)" },
  badgeApp: { backgroundColor: "rgba(167,139,250,0.12)", borderColor: "rgba(167,139,250,0.3)" },
  badgeText: { fontSize: 10, fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.5 },
  badgeTextHw: { color: "#60a5fa" },
  badgeTextApp: { color: "#c4b5fd" },
  time: { color: colors.textDim, fontSize: 12 },
  title: { color: colors.text, fontSize: 15, fontWeight: "700" },
  locationRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 2 },
  coords: { color: colors.teal, fontSize: 13, fontFamily: "monospace", flex: 1 },
  noGps: { color: colors.textMuted, fontSize: 13, fontStyle: "italic" },
  meta: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
});
