import ScrollReveal from "@/components/ui/ScrollReveal";
import HighlightHeadline from "@/components/ui/HighlightHeadline";
import { ALERT_FLOW_DIAGRAM, HOW_IT_WORKS } from "@/constants/copy";

export default function HowItWorks() {
  return (
    <section id="how" className="section-pad bg-cream-dark">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <HighlightHeadline
            as="h2"
            className="heading-section text-charcoal"
            segments={[
              { text: "Press. Locate. " },
              { text: "Alert.", highlight: "green" },
            ]}
          />
        </ScrollReveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {HOW_IT_WORKS.map((step, i) => (
            <ScrollReveal key={i} delay={i * 90}>
              <div className="h-full rounded-2xl border border-charcoal/[0.06] bg-white p-8 shadow-[0_8px_30px_rgba(10,10,10,0.04)]">
                <div
                  className="mb-4 inline-block rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-[0.08em] text-charcoal"
                  style={{
                    background:
                      i === 0
                        ? "var(--hl-pink)"
                        : i === 1
                          ? "var(--hl-yellow)"
                          : "var(--hl-green)",
                  }}
                >
                  {step.title}
                </div>
                <p className="text-base font-medium leading-relaxed text-charcoal/55">{step.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={120} className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-charcoal/[0.06] bg-white shadow-[0_8px_30px_rgba(10,10,10,0.04)]">
            <div className="border-b border-charcoal/[0.06] px-5 py-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-charcoal/40">
                End-to-end alert flow
              </span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[10px] leading-relaxed text-charcoal/70 sm:text-[11px]">
              {ALERT_FLOW_DIAGRAM}
            </pre>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
