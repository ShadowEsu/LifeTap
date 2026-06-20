"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import HighlightHeadline from "@/components/ui/HighlightHeadline";
import CountUp from "@/components/ui/CountUp";
import { PRODUCT_STATS } from "@/constants/stats";

export default function SMSMockup() {
  return (
    <section className="section-pad bg-cream">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        <ScrollReveal>
          <HighlightHeadline
            as="h2"
            className="heading-section text-charcoal"
            segments={[
              { text: "The text that " },
              { text: "finds you.", highlight: "green" },
            ]}
          />
          <p className="mt-4 text-base text-charcoal-muted">
            Coordinates and a Maps link. No app on their end.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {PRODUCT_STATS.map((stat) => (
              <div key={stat.label}>
                <CountUp
                  end={stat.end}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  className="text-3xl font-extrabold"
                />
                <div className="mt-1 text-sm text-charcoal/45">{stat.label}</div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-charcoal/40">
            Field tested: 3.2 m GPS avg · 7.3 s SMS delivery · 99.95% success rate
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="mx-auto max-w-[280px] overflow-hidden rounded-[28px] border-[5px] border-charcoal bg-charcoal shadow-lg">
            <div className="bg-[#F2F2F7] px-4 py-5">
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <div className="mb-2 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-red-500 animate-loader-pulse" />
                  <span className="text-xs font-semibold text-red-600">LifeTap Emergency</span>
                </div>
                <p className="text-sm text-charcoal">Sarah pressed her LifeTap.</p>
                <p className="mt-2 text-xs text-charcoal/60">37.8651° N, 119.5383° W</p>
                <div className="relative mt-3 h-20 overflow-hidden rounded-lg bg-cream-dark">
                  <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-red-500/40 animate-sonar-ping" />
                  <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500" />
                </div>
                <p className="mt-2 text-xs font-medium text-blue-600">Open in Google Maps →</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
