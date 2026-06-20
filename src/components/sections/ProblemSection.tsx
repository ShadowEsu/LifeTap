import ScrollReveal from "@/components/ui/ScrollReveal";
import HighlightHeadline from "@/components/ui/HighlightHeadline";
import HighlightMark from "@/components/ui/HighlightMark";
import { PROBLEM_STATS } from "@/constants/stats";

const ACCENT_BG = {
  pink: "var(--hl-pink)",
  yellow: "var(--hl-yellow)",
  green: "var(--hl-green)",
} as const;

export default function ProblemSection() {
  return (
    <section id="problem" className="section-pad bg-cream">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <HighlightHeadline
            as="h2"
            className="heading-section max-w-2xl text-charcoal"
            segments={[
              { text: "Seconds " },
              { text: "matter.", highlight: "yellow" },
            ]}
          />
          <p className="mt-5 max-w-lg text-lg text-charcoal-muted">
            Real numbers from kidnappings, earthquakes, and falls. Unlocking a phone is not a plan when{" "}
            <HighlightMark color="pink" delay={0.1}>
              help needs to arrive now.
            </HighlightMark>
          </p>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="mt-12 overflow-hidden rounded-3xl border border-charcoal/[0.08] bg-white shadow-[0_16px_50px_rgba(10,10,10,0.07)]">
            <div className="grid grid-cols-1 divide-y divide-charcoal/[0.06] md:grid-cols-3 md:divide-x md:divide-y-0">
              {PROBLEM_STATS.map((s) => (
                <div key={s.label} className="px-8 py-10 text-center md:py-12">
                  <div
                    className="mx-auto inline-block rounded-xl px-4 py-2 text-[clamp(2.5rem,5vw,3.75rem)] font-extrabold leading-none tracking-[-0.04em] text-charcoal"
                    style={{ background: ACCENT_BG[s.accent] }}
                  >
                    {s.value}
                  </div>
                  <p className="mx-auto mt-4 max-w-[220px] text-base font-semibold leading-snug text-charcoal/70">
                    {s.label}
                  </p>
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.1em] text-charcoal/30">
                    {s.source}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
