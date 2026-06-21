import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Link, router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "@/lib/auth";
import { GlassCard } from "@/components/GlassCard";
import { colors, spacing, radius } from "@/constants/theme";

export default function LoginScreen() {
  const { signIn, demoMode } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onLogin = async () => {
    setLoading(true);
    setError(null);
    const err = await signIn(email.trim(), password);
    setLoading(false);
    if (err) setError(err);
    else router.replace("/(tabs)");
  };

  const enterDemo = async () => {
    setEmail("demo@lifetap.app");
    setPassword("demo");
    setLoading(true);
    const err = await signIn("demo@lifetap.app", "demo");
    setLoading(false);
    if (!err) router.replace("/(tabs)");
  };

  return (
    <View style={styles.root}>
      <LinearGradient colors={["#0a0e18", "#06080c", "#120810"]} style={StyleSheet.absoluteFill} />
      <View style={styles.orb1} />
      <View style={styles.orb2} />

      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.flex}>
          <View style={styles.hero}>
            <View style={styles.logoMark}>
              <Text style={styles.logoIcon}>⛑</Text>
            </View>
            <Text style={styles.logo}>
              Life<Text style={styles.logoAccent}>Tap</Text>
            </Text>
            <Text style={styles.tagline}>Your lifeline when seconds matter</Text>
            <Text style={styles.sub}>Live safety intel · instant alerts · always connected</Text>
          </View>

          <GlassCard style={styles.form}>
            <Text style={styles.formTitle}>Welcome back</Text>

            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={colors.textDim}
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={colors.textDim}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            {error && <Text style={styles.error}>{error}</Text>}

            <Pressable style={styles.btnWrap} onPress={onLogin} disabled={loading}>
              <LinearGradient colors={["#ff6b7a", "#ff4757"]} style={styles.btn}>
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.btnText}>Sign in</Text>
                )}
              </LinearGradient>
            </Pressable>

            {demoMode && (
              <Pressable style={styles.demoBtn} onPress={enterDemo}>
                <Text style={styles.demoBtnText}>Preview app — demo mode</Text>
              </Pressable>
            )}

            <Link href="/(auth)/signup" asChild>
              <Pressable style={styles.linkWrap}>
                <Text style={styles.link}>Create account</Text>
              </Pressable>
            </Link>
          </GlassCard>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1, justifyContent: "center", padding: spacing.lg },
  safe: { flex: 1 },
  orb1: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "rgba(255, 71, 87, 0.12)",
    top: -80,
    right: -60,
  },
  orb2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(45, 212, 191, 0.08)",
    bottom: 120,
    left: -40,
  },
  hero: { alignItems: "center", marginBottom: spacing.xl },
  logoMark: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: "rgba(255,71,87,0.35)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  logoIcon: { fontSize: 28 },
  logo: { fontSize: 40, fontWeight: "800", color: colors.text, letterSpacing: -1 },
  logoAccent: { color: colors.accent },
  tagline: { color: colors.text, fontSize: 16, marginTop: 8, fontWeight: "600" },
  sub: { color: colors.textMuted, fontSize: 13, marginTop: 6, textAlign: "center" },
  form: { padding: spacing.lg, gap: spacing.sm },
  formTitle: { color: colors.text, fontSize: 18, fontWeight: "700", marginBottom: 4 },
  input: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    color: colors.text,
    fontSize: 16,
  },
  btnWrap: { marginTop: spacing.sm, borderRadius: radius.md, overflow: "hidden" },
  btn: { padding: spacing.md, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  demoBtn: {
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.teal + "55",
    backgroundColor: colors.tealSoft,
    alignItems: "center",
  },
  demoBtnText: { color: colors.teal, fontWeight: "700" },
  error: { color: colors.accent, fontSize: 13 },
  linkWrap: { alignItems: "center", paddingVertical: spacing.sm },
  link: { color: colors.textMuted, fontSize: 14 },
});
