export const colors = {
  bg: "#06080c",
  bgCard: "rgba(20, 24, 32, 0.92)",
  bgGlass: "rgba(16, 20, 28, 0.75)",
  bgElevated: "#1c2230",
  text: "#f4f6fa",
  textMuted: "#949eb5",
  textDim: "#6b7389",
  accent: "#ff4757",
  accentGlow: "rgba(255, 71, 87, 0.45)",
  accentSoft: "rgba(255, 71, 87, 0.12)",
  teal: "#2dd4bf",
  tealSoft: "rgba(45, 212, 191, 0.12)",
  safe: "#34d399",
  warn: "#fbbf24",
  danger: "#ff4757",
  blue: "#3b82f6",
  purple: "#a78bfa",
  border: "rgba(255, 255, 255, 0.07)",
  borderLight: "rgba(255, 255, 255, 0.12)",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
  full: 999,
};

export const shadow = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 12,
  },
  glow: {
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 8,
  },
};

export function riskColor(score: number): string {
  if (score < 25) return colors.safe;
  if (score < 50) return colors.teal;
  if (score < 75) return colors.warn;
  return colors.danger;
}

export function riskGradient(score: number): [string, string] {
  const c = riskColor(score);
  return [c, `${c}88`];
}
