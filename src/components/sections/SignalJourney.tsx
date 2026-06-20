"use client";

import { useEffect, useRef, useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const TIMELINE_STEPS = [
  { time: "0:00", label: "Button pressed" },
  { time: "0:01", label: "Buzzer sounds" },
  { time: "0:02", label: "GPS acquired" },
  { time: "0:04", label: "Coordinates locked" },
  { time: "0:05", label: "Twilio API called" },
  { time: "0:07", label: "SMS sent" },
  { time: "0:08", label: "Contacts alerted" },
  { time: "0:10", label: "Responder acknowledges" },
  { time: "0:15", label: "Help dispatched", final: true },
];

export default function SignalJourney() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [progressWidth, setProgressWidth] = useState("0%");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          setTimeout(() => setProgressWidth("calc(100% - 24px)"), 200);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="journey" className="relative overflow-hidden bg-[#0B1628] px-6 py-[140px] md:px-[52px]">
      {/* Scan line */}
      <div
        className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[rgba(59,130,246,0.3)] to-transparent"
        style={{ animation: "scan-line 6s linear infinite" }}
      />

      <div className="mx-auto max-w-[1080px]">
        <ScrollReveal className="mb-[72px]">
          <span className="mb-4 block text-[10px] font-bold uppercase tracking-[0.22em] text-amber/80">
            Signal Journey
          </span>
          <h2 className="font-display text-[clamp(36px,5vw,68px)] font-extrabold leading-[1.02] tracking-[-0.02em] text-cream">
            From press to help.
            <br />
            <em className="font-light not-italic text-cream/50">In 15 seconds.</em>
          </h2>
        </ScrollReveal>

        <div ref={sectionRef} className="relative">
          <div className="absolute left-3 right-3 top-[14px] h-px bg-white/[0.07]" />
          <div
            className="absolute left-3 top-[14px] z-[2] h-px bg-gradient-to-r from-amber via-[#3B82F6] to-sage transition-[width] duration-[2800ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: progressWidth }}
          />

          <div className="relative z-[3] grid grid-cols-9 gap-0 overflow-x-auto">
            {TIMELINE_STEPS.map((step, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-2.5 transition-all duration-400"
                style={{
                  opacity: active ? 1 : 0,
                  transform: active ? "translateY(0)" : "translateY(12px)",
                  transitionDelay: active ? `${i * 200 + 300}ms` : "0ms",
                }}
              >
                <div
                  className="flex h-[26px] w-[26px] items-center justify-center rounded-full border-[1.5px] transition-all duration-300"
                  style={{
                    background: step.final ? "rgba(77,184,138,0.12)" : active ? "rgba(226,123,60,0.15)" : "#0B1628",
                    borderColor: step.final ? "#4DB88A" : active ? "#E27B3C" : "rgba(255,255,255,0.15)",
                    boxShadow: active
                      ? step.final
                        ? "0 0 10px rgba(77,184,138,0.4)"
                        : "0 0 10px rgba(226,123,60,0.4)"
                      : "none",
                  }}
                >
                  <div
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      background: step.final ? "#4DB88A" : active ? "#E27B3C" : "rgba(255,255,255,0.2)",
                    }}
                  />
                </div>
                <span
                  className="text-[10px] font-bold tracking-[0.06em]"
                  style={{ color: step.final ? "#4DB88A" : "rgba(248,245,238,0.3)" }}
                >
                  {step.time}
                </span>
                <span
                  className="text-center text-[11px] leading-snug"
                  style={{
                    color: step.final ? "#4DB88A" : "rgba(248,245,238,0.4)",
                    fontWeight: step.final ? 600 : 400,
                  }}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
