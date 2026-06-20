"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Frame } from "@/types";

gsap.registerPlugin(ScrollTrigger);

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

function Pane({ frames, side }: { frames: Frame[]; side: "without" | "with" }) {
  const isWith = side === "with";
  return (
    <div className={`relative overflow-hidden ${isWith ? "bg-cream" : "bg-cream-dark"}`}>
      {frames.map((f, i) => (
        <div
          key={i}
          data-without={!isWith ? i : undefined}
          data-with={isWith ? i : undefined}
          className="absolute inset-0 flex flex-col justify-center px-8 py-12 md:px-14 lg:px-16"
        >
          <div className={`mb-5 text-sm font-semibold uppercase tracking-wider md:text-base ${isWith ? "text-amber" : "text-charcoal/35"}`}>
            {f.time}
          </div>
          <h3 className="mb-4 max-w-lg text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">{f.head}</h3>
          {f.signal && (
            <div className="mb-4 max-w-sm rounded-xl bg-cream-dark p-5 text-base md:text-lg">
              <div className="font-bold text-amber">Signal sent</div>
              <div className="mt-1 text-charcoal/70">37.8651° N, 119.5383° W</div>
            </div>
          )}
          {f.badge && (
            <span className={`mb-4 inline-block w-fit rounded-full px-4 py-1.5 text-sm font-bold ${f.bad ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}`}>
              {f.badge}
            </span>
          )}
          <p className="max-w-md text-base leading-relaxed text-charcoal/55 md:text-lg">{f.body}</p>
        </div>
      ))}
    </div>
  );
}

export default function TwoFutures() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      for (let i = 1; i < 4; i++) {
        gsap.set(`[data-without="${i}"], [data-with="${i}"]`, { opacity: 0, y: 32 });
      }
      const tl = gsap.timeline();
      tl.to('[data-without="0"], [data-with="0"]', { opacity: 0, y: -24, duration: 0.25 }, 0.5)
        .to('[data-without="1"], [data-with="1"]', { opacity: 1, y: 0, duration: 0.25, stagger: 0.05 }, 0.55)
        .to('[data-without="1"], [data-with="1"]', { opacity: 0, y: -24, duration: 0.25 }, 1.5)
        .to('[data-without="2"], [data-with="2"]', { opacity: 1, y: 0, duration: 0.25, stagger: 0.05 }, 1.55)
        .to('[data-without="2"], [data-with="2"]', { opacity: 0, y: -24, duration: 0.25 }, 2.5)
        .to('[data-without="3"], [data-with="3"]', { opacity: 1, y: 0, duration: 0.25, stagger: 0.05 }, 2.55);

      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.4,
        animation: tl,
        onUpdate: (self) => setStep(Math.min(3, Math.floor(self.progress * 3.6))),
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative hidden h-[280vh] md:block">
      <div className="sticky top-0 flex h-screen flex-col">
        <div className="grid h-[72px] shrink-0 grid-cols-[1fr_2px_1fr] border-b border-charcoal/10 md:h-20">
          <div className="flex items-center justify-center bg-charcoal/[0.05] px-4">
            <span className="text-center text-lg font-extrabold uppercase tracking-[0.06em] text-charcoal/55 md:text-2xl lg:text-3xl">
              Without LifeTap
            </span>
          </div>
          <div className="bg-charcoal/15" />
          <div className="flex items-center justify-center bg-[var(--hl-yellow)]/50 px-4">
            <span className="text-center text-lg font-extrabold uppercase tracking-[0.06em] text-charcoal md:text-2xl lg:text-3xl">
              With LifeTap
            </span>
          </div>
        </div>
        <div className="grid flex-1 grid-cols-[1fr_1px_1fr]">
          <Pane frames={WITHOUT} side="without" />
          <div className="bg-charcoal/8" />
          <Pane frames={WITH} side="with" />
        </div>
        <div className="flex items-center justify-center gap-2 py-4 text-sm text-charcoal/30">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-0.5 rounded-full transition-all" style={{ width: step === i ? 20 : 8, background: step === i ? "#E27B3C" : "rgba(17,17,17,0.12)" }} />
          ))}
          <span className="ml-1">{step + 1} / 4</span>
        </div>
      </div>
    </section>
  );
}
