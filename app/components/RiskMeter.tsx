import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, radius, riskColor } from "@/constants/theme";

type Props = {
  score: number;
  label: string;
  compact?: boolean;
};

export function RiskMeter({ score, label, compact }: Props) {
  const color = riskColor(score);

  return (
    <View style={styles.wrap}>
      <View style={styles.topRow}>
        <Text style={styles.title}>Safety index</Text>
        <View style={[styles.badge, { backgroundColor: `${color}22`, borderColor: `${color}44` }]}>
          <View style={[styles.dot, { backgroundColor: color }]} />
          <Text style={[styles.badgeText, { color }]}>{label}</Text>
        </View>
      </View>

      <View style={styles.track}>
        <LinearGradient
          colors={[colors.safe, colors.teal, colors.warn, colors.danger]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.mask, { width: `${100 - score}%` }]} />
        <View style={[styles.thumb, { left: `${Math.max(2, Math.min(98, score))}%`, borderColor: color }]}>
          <Text style={[styles.scoreText, { color }]}>{score}</Text>
        </View>
      </View>

      {!compact && (
        <Text style={styles.hint}>Combined crime, hazards & context — tap destination for full brief</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  badgeText: { fontSize: 12, fontWeight: "700" },
  track: {
    height: 10,
    borderRadius: radius.full,
    overflow: "visible",
    position: "relative",
  },
  mask: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: colors.bgElevated,
    borderTopRightRadius: radius.full,
    borderBottomRightRadius: radius.full,
  },
  thumb: {
    position: "absolute",
    top: -7,
    marginLeft: -18,
    width: 36,
    height: 24,
    backgroundColor: colors.bg,
    borderRadius: 8,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  scoreText: { fontSize: 11, fontWeight: "800" },
  hint: { color: colors.textDim, fontSize: 11, lineHeight: 16 },
});
