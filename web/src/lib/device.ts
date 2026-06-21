export async function getBatteryPct(): Promise<number | null> {
  try {
    const nav = navigator as Navigator & {
      getBattery?: () => Promise<{ level: number }>;
    };
    if (!nav.getBattery) return null;
    const b = await nav.getBattery();
    return Math.round(b.level * 100);
  } catch {
    return null;
  }
}

export function getNetworkType(): string | null {
  const conn = (navigator as Navigator & { connection?: { effectiveType?: string } }).connection;
  return conn?.effectiveType ?? null;
}

export function haptic(type: "light" | "heavy" | "success" | "error") {
  if (navigator.vibrate) {
    const patterns: Record<string, number | number[]> = {
      light: 10,
      heavy: [20, 40, 20],
      success: [10, 30, 10],
      error: [40, 60, 40],
    };
    navigator.vibrate(patterns[type]);
  }
}
