import { ScrollView, View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { GlassCard } from "@/components/GlassCard";
import { colors, spacing, radius } from "@/constants/theme";

type Integration = {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  name: string;
  role: string;
  desc: string;
  color: string;
  code: string;
};

const INTEGRATIONS: Integration[] = [
  {
    id: "arize",
    icon: "telescope-outline",
    name: "Arize Phoenix",
    role: "LLM observability",
    desc: "Traces every OpenAI call — prompts, latency, tokens for demo judges.",
    color: "#f59e0b",
    code: "phoenix.otel + OpenAIInstrumentor",
  },
  {
    id: "ttc",
    icon: "flash-outline",
    name: "The Token Company",
    role: "Prompt compression",
    desc: "Wraps OpenAI client to compress safety prompts with same quality.",
    color: "#22d3ee",
    code: "with_compression(OpenAI(...))",
  },
  {
    id: "openai",
    icon: "sparkles-outline",
    name: "OpenAI",
    role: "Safety intel",
    desc: "Generates “What to expect” from crime, hazards, and news data.",
    color: "#10b981",
    code: "POST /api/safety-summary",
  },
  {
    id: "twilio",
    icon: "chatbubble-ellipses-outline",
    name: "Twilio",
    role: "Emergency SMS",
    desc: "Hardware + app both SMS contacts with GPS and Google Maps link.",
    color: "#f43f5e",
    code: "client.messages.create(...)",
  },
  {
    id: "supabase",
    icon: "server-outline",
    name: "Supabase",
    role: "Auth + data",
    desc: "Emergency contacts, alert_logs history, row-level security.",
    color: "#34d399",
    code: "emergency_contacts · alert_logs",
  },
  {
    id: "maps",
    icon: "map-outline",
    name: "Google Maps",
    role: "Navigation",
    desc: "Live map, geocoding, map links in every SMS alert.",
    color: "#60a5fa",
    code: "maps.google.com/?q=lat,lng",
  },
];

const PIPELINE = ["Trigger", "Locate", "Route", "AI brief", "SMS deliver"];

function FlowBox({
  label,
  title,
  sub,
  tone,
}: {
  label?: string;
  title: string;
  sub: string;
  tone: "hw" | "app" | "hub";
}) {
  const bg =
    tone === "hw"
      ? "rgba(59,130,246,0.1)"
      : tone === "app"
        ? "rgba(167,139,250,0.1)"
        : "rgba(255,71,87,0.12)";
  const border =
    tone === "hw"
      ? "rgba(59,130,246,0.3)"
      : tone === "app"
        ? "rgba(167,139,250,0.3)"
        : "rgba(255,71,87,0.35)";

  return (
    <View style={[styles.flowBox, { backgroundColor: bg, borderColor: border }]}>
      {label && <Text style={styles.flowLabel}>{label}</Text>}
      <Text style={styles.flowTitle}>{title}</Text>
      <Text style={styles.flowSub}>{sub}</Text>
    </View>
  );
}

export default function SystemScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <GlassCard style={styles.hero}>
        <Text style={styles.eyebrow}>LifeTap platform</Text>
        <Text style={styles.heroTitle}>Two paths, one lifeline</Text>
        <Text style={styles.heroSub}>
          Physical Arduino panic button + this React Native app share the same emergency network,
          AI safety briefs, and alert history.
        </Text>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statVal}>&lt;1s</Text>
            <Text style={styles.statLbl}>Buzzer</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statVal}>2</Text>
            <Text style={styles.statLbl}>Channels</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statVal}>7</Text>
            <Text style={styles.statLbl}>Integrations</Text>
          </View>
        </View>
      </GlassCard>

      <Text style={styles.sectionTitle}>Architecture</Text>
      <GlassCard style={styles.arch}>
        <FlowBox label="hardware/" title="Arduino Uno" sub="Button · GPS · Buzzer" tone="hw" />
        <Text style={styles.arrow}>↓ USB serial → Pi 3</Text>
        <FlowBox title="pi_listener.py" sub="Twilio SMS on EMERGENCY:" tone="hw" />
        <View style={styles.hubWrap}>
          <FlowBox title="Twilio SMS" sub="Contacts + Maps link" tone="hub" />
        </View>
        <FlowBox label="app/" title="LifeTap Mobile" sub="Maps · Safety Brief · Hold alert" tone="app" />
        <Text style={styles.arrow}>↓ HTTPS → api/server.py</Text>
        <FlowBox title="OpenAI + TTC + Arize" sub="AI brief then SMS" tone="app" />
      </GlassCard>

      <Text style={styles.sectionTitle}>Alert pipeline</Text>
      <View style={styles.pipeline}>
        {PIPELINE.map((step, i) => (
          <View key={step} style={styles.pipeStep}>
            <View style={styles.pipeNum}>
              <Text style={styles.pipeNumText}>{String(i + 1).padStart(2, "0")}</Text>
            </View>
            <Text style={styles.pipeLabel}>{step}</Text>
            {i < PIPELINE.length - 1 && <Ionicons name="chevron-forward" size={14} color={colors.textDim} />}
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Tech stack</Text>
      {INTEGRATIONS.map((item) => (
        <GlassCard key={item.id} style={styles.intCard}>
          <View style={styles.intHead}>
            <View style={[styles.intIcon, { backgroundColor: `${item.color}18` }]}>
              <Ionicons name={item.icon} size={20} color={item.color} />
            </View>
            <View style={styles.intMeta}>
              <Text style={styles.intName}>{item.name}</Text>
              <Text style={styles.intRole}>{item.role}</Text>
            </View>
          </View>
          <Text style={styles.intDesc}>{item.desc}</Text>
          <View style={styles.codeBox}>
            <Text style={styles.code}>{item.code}</Text>
          </View>
        </GlassCard>
      ))}

      <GlassCard style={styles.folderCard}>
        <Text style={styles.sectionTitle}>Repo folders</Text>
        {[
          ["hardware/", "Arduino firmware + Pi listener"],
          ["app/", "This Expo React Native app"],
          ["api/", "FastAPI · Twilio · OpenAI · Arize"],
          ["supabase/", "Schema + migrations"],
        ].map(([name, desc]) => (
          <View key={name} style={styles.folderRow}>
            <Text style={styles.folderName}>{name}</Text>
            <Text style={styles.folderDesc}>{desc}</Text>
          </View>
        ))}
      </GlassCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.md, paddingBottom: spacing.xxl, gap: 4 },
  hero: { padding: spacing.lg, gap: 10, marginBottom: spacing.sm },
  eyebrow: {
    color: colors.teal,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  heroTitle: { color: colors.text, fontSize: 22, fontWeight: "800", letterSpacing: -0.5 },
  heroSub: { color: colors.textMuted, fontSize: 14, lineHeight: 21 },
  statsRow: { flexDirection: "row", gap: 12, marginTop: 8 },
  stat: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: radius.md,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
  },
  statVal: { color: colors.text, fontSize: 20, fontWeight: "800" },
  statLbl: { color: colors.textDim, fontSize: 10, fontWeight: "600", marginTop: 2 },
  sectionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    marginLeft: 4,
  },
  arch: { padding: spacing.md, gap: 10 },
  flowBox: {
    borderRadius: radius.md,
    borderWidth: 1,
    padding: 14,
    alignItems: "center",
  },
  flowLabel: { fontFamily: "monospace", fontSize: 10, color: colors.textDim, marginBottom: 4 },
  flowTitle: { color: colors.text, fontSize: 14, fontWeight: "700" },
  flowSub: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  arrow: { textAlign: "center", color: colors.textDim, fontSize: 11, fontFamily: "monospace" },
  hubWrap: { alignItems: "center", paddingVertical: 4 },
  pipeline: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: spacing.sm },
  pipeStep: { flexDirection: "row", alignItems: "center", gap: 4 },
  pipeNum: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  pipeNumText: { color: colors.accent, fontSize: 10, fontWeight: "800" },
  pipeLabel: { color: colors.textMuted, fontSize: 12, fontWeight: "600", marginRight: 4 },
  intCard: { padding: spacing.md, gap: 10, marginBottom: 10 },
  intHead: { flexDirection: "row", gap: 12, alignItems: "center" },
  intIcon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  intMeta: { flex: 1 },
  intName: { color: colors.text, fontSize: 15, fontWeight: "700" },
  intRole: { color: colors.textDim, fontSize: 12 },
  intDesc: { color: colors.textMuted, fontSize: 13, lineHeight: 19 },
  codeBox: {
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  code: { fontFamily: "monospace", fontSize: 11, color: colors.teal },
  folderCard: { padding: spacing.md, gap: 12, marginTop: spacing.sm },
  folderRow: {
    flexDirection: "row",
    gap: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  folderName: { fontFamily: "monospace", color: colors.teal, fontSize: 13, fontWeight: "600", width: 90 },
  folderDesc: { color: colors.textMuted, fontSize: 13, flex: 1 },
});
