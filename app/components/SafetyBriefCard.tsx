import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafetyBrief } from "@/lib/safety";
import { GlassCard } from "@/components/GlassCard";
import { RiskMeter } from "@/components/RiskMeter";
import { colors, spacing, radius } from "@/constants/theme";

type Props = {
  brief: SafetyBrief;
  compact?: boolean;
  variant?: "current" | "destination";
};

function InsightRow({
  icon,
  label,
  value,
  tone,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  tone?: "safe" | "warn" | "danger" | "neutral";
}) {
  const iconColor =
    tone === "safe" ? colors.safe : tone === "warn" ? colors.warn : tone === "danger" ? colors.danger : colors.teal;

  return (
    <View style={styles.row}>
      <View style={[styles.iconWrap, { backgroundColor: `${iconColor}18` }]}>
        <Ionicons name={icon} size={16} color={iconColor} />
      </View>
      <View style={styles.rowBody}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowValue}>{value}</Text>
      </View>
    </View>
  );
}

export function SafetyBriefCard({ brief, compact, variant = "current" }: Props) {
  const crimeTone = brief.crimeScore >= 60 ? "danger" : brief.crimeScore >= 40 ? "warn" : "safe";
  const hazardTone = brief.disasters.length ? "warn" : "safe";

  return (
    <GlassCard style={[styles.card, compact ? styles.compact : undefined]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>{variant === "destination" ? "Destination" : "Live area"}</Text>
          <Text style={styles.location} numberOfLines={compact ? 1 : 2}>
            {brief.label}
          </Text>
        </View>
        {brief.isDemo && (
          <View style={styles.demoPill}>
            <Text style={styles.demoText}>Demo</Text>
          </View>
        )}
      </View>

      <RiskMeter score={brief.panicProbability} label={brief.riskLabel} compact={compact} />

      {!compact && (
        <View style={styles.insights}>
          <InsightRow
            icon="shield-checkmark"
            label="Crime index"
            value={`${brief.crimeScore}/100 · ${brief.crimeLabel}`}
            tone={crimeTone}
          />
          <InsightRow
            icon="thunderstorm"
            label="Natural hazards"
            value={
              brief.disasters.length
                ? brief.disasters.map((d) => d.title).join(" · ")
                : "Clear within 50 mi"
            }
            tone={hazardTone}
          />
          {brief.news.slice(0, 2).map((n, i) => (
            <InsightRow key={i} icon="newspaper-outline" label={n.source} value={n.title} />
          ))}
          <View style={styles.summaryBox}>
            <Text style={styles.summaryLabel}>What to expect</Text>
            <Text style={styles.summary}>{brief.summary}</Text>
          </View>
        </View>
      )}
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.md,
    gap: spacing.md,
  },
  compact: {
    paddingVertical: 14,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  eyebrow: {
    color: colors.teal,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  location: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: -0.3,
    maxWidth: 260,
  },
  demoPill: {
    backgroundColor: "rgba(251, 191, 36, 0.15)",
    borderColor: "rgba(251, 191, 36, 0.35)",
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  demoText: { color: colors.warn, fontSize: 10, fontWeight: "700" },
  insights: { gap: 12 },
  row: { flexDirection: "row", gap: 12, alignItems: "flex-start" },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  rowBody: { flex: 1, gap: 2 },
  rowLabel: {
    color: colors.textDim,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  rowValue: { color: colors.text, fontSize: 13, lineHeight: 19 },
  summaryBox: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 6,
  },
  summaryLabel: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  summary: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 20,
  },
});
