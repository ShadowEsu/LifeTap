import { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Animated, Pressable, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { colors, spacing, radius, shadow } from "@/constants/theme";

const HOLD_MS = 1500;
const COOLDOWN_MS = 30000;

type Props = {
  onTrigger: () => Promise<{ success: boolean; error?: string }>;
  disabled?: boolean;
};

export function PanicButton({ onTrigger, disabled }: Props) {
  const [holding, setHolding] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const progress = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(1)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (disabled || cooldown || holding) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.06, duration: 1200, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 1200, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [disabled, cooldown, holding, pulse]);

  const reset = () => {
    setHolding(false);
    progress.setValue(0);
    if (timer.current) clearTimeout(timer.current);
  };

  const onPressIn = () => {
    if (disabled || cooldown) return;
    setHolding(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    Animated.timing(progress, { toValue: 1, duration: HOLD_MS, useNativeDriver: false }).start();

    timer.current = setTimeout(async () => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      reset();
      setCooldown(true);
      setTimeout(() => setCooldown(false), COOLDOWN_MS);
      const result = await onTrigger();
      if (result.success) {
        Alert.alert("Alert sent", "Your emergency contacts have been notified with your location.");
      } else {
        Alert.alert("Could not send", result.error ?? "Check API server and contacts.");
      }
    }, HOLD_MS);
  };

  const widthInterp = progress.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] });

  return (
    <View style={styles.wrap}>
      <Animated.View style={[styles.pulseRing, { transform: [{ scale: pulse }] }, shadow.glow]} />
      <Pressable
        onPressIn={onPressIn}
        onPressOut={() => holding && reset()}
        disabled={disabled || cooldown}
        style={({ pressed }) => [styles.outer, pressed && styles.pressed, (disabled || cooldown) && styles.disabled]}
        accessibilityLabel="LifeTap emergency. Hold 1.5 seconds."
      >
        <LinearGradient
          colors={cooldown ? ["#555", "#444"] : ["#ff6b7a", "#ff4757", "#e63946"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.button}
        >
          <Animated.View style={[styles.progress, { width: widthInterp }]} />
          <View style={styles.inner}>
            <Text style={styles.icon}>⛑</Text>
            <Text style={styles.text}>{cooldown ? "Standby" : holding ? "Keep holding…" : "LifeTap"}</Text>
            <Text style={styles.sub}>{cooldown ? "30s cooldown" : "Hold 1.5s · emergency alert"}</Text>
          </View>
        </LinearGradient>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", paddingHorizontal: spacing.md, paddingBottom: 4 },
  pulseRing: {
    position: "absolute",
    width: "92%",
    height: 76,
    borderRadius: radius.xl,
    backgroundColor: colors.accentGlow,
    opacity: 0.35,
  },
  outer: { width: "100%", borderRadius: radius.xl, ...shadow.glow },
  pressed: { opacity: 0.95, transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.55 },
  button: {
    minHeight: 76,
    borderRadius: radius.xl,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },
  progress: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.22)",
  },
  inner: { alignItems: "center", justifyContent: "center", paddingVertical: 14 },
  icon: { fontSize: 18, marginBottom: 2 },
  text: { color: "#fff", fontSize: 20, fontWeight: "800", letterSpacing: 0.5 },
  sub: { color: "rgba(255,255,255,0.88)", fontSize: 11, marginTop: 2, fontWeight: "500" },
});
