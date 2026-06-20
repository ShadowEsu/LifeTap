import ScrollReveal from "@/components/ui/ScrollReveal";
import HighlightHeadline from "@/components/ui/HighlightHeadline";
import { COMPARISON_ROWS } from "@/constants/stats";

export default function ComparisonTable() {
  return (
    <section className="section-pad bg-cream-dark">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal>
          <HighlightHeadline
            as="h2"
            className="heading-section text-charcoal"
            segments={[
              { text: "911 vs " },
              { text: "LifeTap.", highlight: "green" },
            ]}
          />
        </ScrollReveal>

        <ScrollReveal delay={80} className="mt-12 overflow-hidden rounded-2xl border border-charcoal/[0.06] bg-white shadow-[0_8px_30px_rgba(10,10,10,0.04)]">
          {COMPARISON_ROWS.map((row, i) => (
            <div key={i} className="grid grid-cols-2 border-b border-charcoal/[0.06] last:border-0">
              <div className="px-3 py-3.5 text-xs font-medium text-charcoal/40 sm:px-5 sm:py-4 sm:text-sm">{row.bad}</div>
              <div className="border-l border-charcoal/[0.06] bg-[var(--hl-green)]/20 px-3 py-3.5 text-xs font-bold text-charcoal sm:px-5 sm:py-4 sm:text-sm">
                {row.good}
              </div>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
