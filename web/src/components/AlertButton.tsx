import { useRef, useState } from "react";
import { db } from "../db";
import { getBatteryPct, getNetworkType, haptic } from "../lib/device";
import { sendEmergency } from "../lib/alertService";
import { useAppStore } from "../store/appStore";

const HOLD_MS = 1500;

type Props = { lat: number; lng: number; accuracy: number | null };

export function AlertButton({ lat, lng, accuracy }: Props) {
  const [phase, setPhase] = useState<"idle" | "holding" | "countdown" | "cooldown" | "sent">("idle");
  const [holdPct, setHoldPct] = useState(0);
  const [cancelSec, setCancelSec] = useState(5);
  const holdStart = useRef(0);
  const holdTimer = useRef<ReturnType<typeof setInterval>>();
  const cancelTimer = useRef<ReturnType<typeof setInterval>>();
  const setAlertSent = useAppStore((s) => s.setAlertSent);

  const logPress = async (opts: { duration_held_ms: number; cancelled: boolean; fired: boolean; contacts_notified?: number }) => {
    await db.presses.add({
      id: `press-${Date.now()}`,
      timestamp: new Date().toISOString(),
      latitude: lat,
      longitude: lng,
      accuracy,
      duration_held_ms: opts.duration_held_ms,
      cancelled: opts.cancelled,
      fired: opts.fired,
      battery_pct: await getBatteryPct(),
      network_type: getNetworkType(),
      contacts_notified: opts.contacts_notified,
    });
    window.dispatchEvent(new Event("lifetap-db-updated"));
  };

  const fireAlert = async (duration: number) => {
    haptic("heavy");
    setPhase("sent");
    const result = await sendEmergency(lat, lng);
    await logPress({ duration_held_ms: duration, cancelled: false, fired: true, contacts_notified: result.contacts?.length });
    setAlertSent(true, result.contacts ?? []);
    haptic("success");
    setTimeout(() => setPhase("cooldown"), 2000);
    setTimeout(() => setPhase("idle"), 32000);
  };

  const startHold = () => {
    if (phase === "cooldown" || phase === "countdown") return;
    setPhase("holding");
    holdStart.current = Date.now();
    holdTimer.current = setInterval(() => {
      const pct = Math.min(100, ((Date.now() - holdStart.current) / HOLD_MS) * 100);
      setHoldPct(pct);
      if (pct >= 100) {
        clearInterval(holdTimer.current!);
        startCountdown(Date.now() - holdStart.current);
      }
    }, 40);
  };

  const startCountdown = (duration: number) => {
    setPhase("countdown");
    setCancelSec(5);
    let sec = 5;
    cancelTimer.current = setInterval(() => {
      sec -= 1;
      setCancelSec(sec);
      if (sec <= 0) {
        clearInterval(cancelTimer.current!);
        fireAlert(duration);
      }
    }, 1000);
  };

  const cancel = async () => {
    if (holdTimer.current) clearInterval(holdTimer.current);
    if (cancelTimer.current) clearInterval(cancelTimer.current);
    const duration = Date.now() - holdStart.current;
    if (phase === "holding" || phase === "countdown") {
      await logPress({ duration_held_ms: duration, cancelled: true, fired: false });
    }
    setPhase("idle");
    setHoldPct(0);
  };

  const label =
    phase === "sent"
      ? "Alert sent · contacts notified"
      : phase === "cooldown"
        ? "Standby"
        : phase === "countdown"
          ? `Sending in ${cancelSec}s`
          : phase === "holding"
            ? "Keep holding…"
            : "Hold to send LifeTap alert";

  return (
    <div>
      {phase === "countdown" && (
        <button type="button" onClick={cancel} className="mb-2 w-full text-xs text-lt-dim hover:text-lt-text py-1">
          Cancel alert
        </button>
      )}
      <button
        type="button"
        disabled={phase === "cooldown"}
        onMouseDown={startHold}
        onMouseUp={() => phase === "holding" && holdPct < 100 && cancel()}
        onMouseLeave={() => phase === "holding" && holdPct < 100 && cancel()}
        onTouchStart={startHold}
        onTouchEnd={() => phase === "holding" && holdPct < 100 && cancel()}
        className="relative w-full overflow-hidden rounded-[10px] bg-gradient-to-b from-[#ff4757] to-[#d93545] disabled:from-lt-border disabled:to-lt-border text-white font-semibold py-4 shadow-[0_4px_14px_rgba(255,71,87,0.25)]"
      >
        <span className="absolute inset-y-0 left-0 bg-white/20 transition-all" style={{ width: `${holdPct}%` }} />
        <span className="relative block">{label}</span>
        <span className="relative block font-mono text-[10px] font-medium opacity-85 mt-1">
          notifies contacts · gps · ai brief
        </span>
      </button>
    </div>
  );
}
