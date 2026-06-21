import ScrollReveal from "@/components/ui/ScrollReveal";
import CountUp from "@/components/ui/CountUp";

const STATS = [
  { value: 1, prefix: "<", suffix: "s", label: "To dispatch location", sub: "Under 10 seconds end-to-end" },
  { value: 8, suffix: "+", label: "Hour battery life", sub: "10,000 mAh main power" },
  { value: 5, suffix: "m", label: "GPS accuracy", sub: "Satellite module" },
  { value: 80, prefix: "$", label: "Total hardware cost", sub: "No monthly monitoring fees" },
];

export default function StatsSection() {
  return (
    <section className="border-y border-charcoal/[0.07] bg-cream-dark px-6 py-[140px] md:px-[52px]">
      <div className="mx-auto max-w-[1080px]">
        <ScrollReveal className="mb-16 text-center">
          <span className="mb-4 block text-[10px] font-bold uppercase tracking-[0.22em] text-amber">
            By The Numbers
          </span>
          <h2 className="font-display text-[clamp(36px,5vw,68px)] font-extrabold leading-[1.02] tracking-[-0.02em] text-charcoal">
            No app.
            <br />
            No call.
            <br />
            <span className="text-amber">No delay.</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-px bg-charcoal/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="flex flex-col items-center bg-cream-dark px-8 py-14 text-center">
                <CountUp
                  end={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  className="font-display text-[clamp(52px,6vw,80px)] font-extrabold leading-none tracking-[-0.03em] text-charcoal"
                />
                <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/40">
                  {stat.label}
                </div>
                <div className="mt-2 font-mono text-xs text-charcoal/30">{stat.sub}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
