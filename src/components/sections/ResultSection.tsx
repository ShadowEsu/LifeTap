import ScrollReveal from "@/components/ui/ScrollReveal";

const MARKETS = [
  { size: "20M+", label: "College students in the US", detail: "Walking alone at night" },
  { size: "54M+", label: "Americans aged 65+", detail: "Fall detection critical need" },
  { size: "66%", label: "Seniors view tech positively", detail: "Growing adoption curve" },
];

export default function ResultSection() {
  return (
    <section id="result" className="relative overflow-hidden bg-[#0B1628] px-6 py-[140px] md:px-[52px]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_50%,rgba(226,123,60,0.06)_0%,transparent_70%)]" />

      <div className="relative mx-auto max-w-[1080px]">
        <ScrollReveal className="mb-20 max-w-[640px]">
          <span className="mb-4 block text-[10px] font-bold uppercase tracking-[0.22em] text-amber/80">
            The Result
          </span>
          <h2 className="font-display text-[clamp(36px,5vw,68px)] font-extrabold leading-[1.02] tracking-[-0.02em] text-cream">
            LifeTap changes
            <br />
            <em className="font-light not-italic text-cream/45">the outcome.</em>
          </h2>
          <p className="mt-6 text-[17px] leading-[1.72] text-cream/45">
            No current solution combines instant activation, GPS tracking, and affordability.
            LifeTap fills that gap. One button between lost and found.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-px bg-white/[0.06] md:grid-cols-3">
          {MARKETS.map((market, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="bg-[#0B1628] p-10">
                <div className="font-display text-[clamp(36px,4vw,52px)] font-extrabold leading-none tracking-[-0.02em] text-amber">
                  {market.size}
                </div>
                <div className="mt-3 text-base font-semibold text-cream">{market.label}</div>
                <div className="mt-2 text-sm text-cream/38">{market.detail}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={200} className="mt-16 border-t border-white/[0.06] pt-12">
          <p className="max-w-[560px] font-display text-[clamp(22px,3vw,32px)] font-bold leading-[1.25] tracking-[-0.01em] text-cream/80">
            Speed advantage. Works without your phone. Simple enough for a panic.
            Cost-effective at $60–80. Peace of mind that is proactive, not reactive.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
