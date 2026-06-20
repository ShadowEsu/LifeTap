"use client";

import { useState } from "react";
import type { Frame } from "@/types";

const WITHOUT: Frame[] = [
  { time: "8:43 PM", head: "Alone on the trail. No signal.", body: "Phone shows one bar — then nothing." },
  { time: "8:47 PM", head: "She tries to call. Nothing works.", body: "Battery at 12%. Guessing which way to walk." },
  { time: "10:22 PM", head: "Friends don't know where she is.", body: "No one knows where to look." },
  { time: "1:16 AM", head: "Found. 4 hours 33 minutes later.", body: "Avoidable.", badge: "T + 4h 33m", bad: true },
];

const WITH: Frame[] = [
  { time: "8:43 PM", head: "Alone on the trail. No signal.", body: "Same moment. Same danger." },
  { time: "8:44 PM", head: "She presses LifeTap once.", body: "GPS sent. 95dB alarm. Under 2 seconds.", signal: true },
  { time: "8:52 PM", head: "Marcus gets the text. Opens Maps.", body: "Two others already driving." },
  { time: "9:12 PM", head: "Found at the trailhead. She's fine.", body: "Home before midnight.", badge: "T + 29m", bad: false },
];

function MobileFrame({ f, variant }: { f: Frame; variant: "without" | "with" }) {
  const isWith = variant === "with";
  return (
    <div className={`rounded-2xl p-6 ${isWith ? "bg-white" : "bg-cream-dark"}`}>
      <p className={`text-xs font-bold uppercase tracking-[0.14em] ${isWith ? "text-charcoal/50" : "text-charcoal/35"}`}>
        {f.time}
      </p>
      <h3 className="mt-3 text-2xl font-bold leading-snug text-charcoal">{f.head}</h3>
      {f.signal && (
        <div className="mt-4 rounded-xl bg-[var(--hl-green)]/30 p-4 text-base">
          <div className="font-bold text-charcoal">Signal sent</div>
          <div className="mt-0.5 text-charcoal/60">37.8651° N, 119.5383° W</div>
        </div>
      )}
      {f.badge && (
        <span
          className={`mt-4 inline-block rounded-full px-3.5 py-1.5 text-sm font-bold ${f.bad ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}`}
        >
          {f.badge}
        </span>
      )}
      <p className="mt-3 text-base leading-relaxed text-charcoal/55">{f.body}</p>
    </div>
  );
}

export default function TwoFuturesMobile() {
  const [tab, setTab] = useState<"without" | "with">("without");
  const [step, setStep] = useState(0);
  const frames = tab === "without" ? WITHOUT : WITH;
  const f = frames[step];

  return (
    <section className="section-pad bg-cream md:hidden">
      <h2 className="heading-section text-charcoal">
        Two futures.
      </h2>
      <p className="mt-3 text-lg text-charcoal-muted">Same moment. Different outcome.</p>

      <div className="mt-6 grid grid-cols-2 gap-1.5 rounded-full bg-cream-dark p-1.5">
        <button
          type="button"
          onClick={() => { setTab("without"); setStep(0); }}
          className={`rounded-full py-4 text-base font-extrabold transition-colors ${tab === "without" ? "bg-white text-charcoal shadow-sm" : "text-charcoal/40"}`}
        >
          Without LifeTap
        </button>
        <button
          type="button"
          onClick={() => { setTab("with"); setStep(0); }}
          className={`rounded-full py-4 text-base font-extrabold transition-colors ${tab === "with" ? "bg-charcoal text-cream shadow-sm" : "text-charcoal/40"}`}
        >
          With LifeTap
        </button>
      </div>

      <div className="mt-4">
        <MobileFrame f={f} variant={tab} />
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {frames.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Step ${i + 1}`}
            onClick={() => setStep(i)}
            className="h-2 rounded-full transition-all"
            style={{
              width: step === i ? 20 : 8,
              background: step === i ? "var(--charcoal)" : "rgba(10,10,10,0.12)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
