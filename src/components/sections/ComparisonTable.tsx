import ScrollReveal from "@/components/ui/ScrollReveal";
import HighlightHeadline from "@/components/ui/HighlightHeadline";
import { COMPARISON_ROWS } from "@/constants/stats";

function CrossIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      className={`h-5 w-5 shrink-0 ${className}`}
    >
      <circle cx="10" cy="10" r="10" className="fill-red-100" />
      <path
        d="M7 7l6 6M13 7l-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="text-red-600"
      />
    </svg>
  );
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      className={`h-5 w-5 shrink-0 ${className}`}
    >
      <circle cx="10" cy="10" r="10" className="fill-green-200" />
      <path
        d="M6 10.5l2.5 2.5L14 7.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-green-800"
      />
    </svg>
  );
}

export default function ComparisonTable() {
  return (
    <section id="comparison" className="section-pad bg-cream-dark">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <HighlightHeadline
            as="h2"
            className="heading-section text-charcoal"
            segments={[
              { text: "911", highlight: "red" },
              { text: " vs " },
              { text: "LifeTap.", highlight: "green" },
            ]}
          />
          <p className="mt-4 max-w-lg text-lg text-charcoal-muted">
            Same emergency. One path leaves you guessing — the other sends your location in seconds.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={80} className="mt-12">
          <div className="overflow-hidden rounded-3xl border border-charcoal/[0.08] bg-white shadow-[0_20px_60px_rgba(10,10,10,0.09)]">
            {/* Column headers — mirrors Two Futures split */}
            <div className="grid grid-cols-2 border-b-2 border-charcoal/10">
              <div className="flex flex-col items-center justify-center gap-1.5 bg-gradient-to-b from-red-100/90 to-red-50/80 px-4 py-6 md:py-7">
                <CrossIcon className="h-6 w-6 md:h-7 md:w-7" />
                <span className="text-center text-base font-extrabold uppercase tracking-[0.05em] text-red-800 md:text-xl">
                  Traditional 911
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-red-600/70 md:text-xs">
                  Slow · No GPS · One call
                </span>
              </div>
              <div className="flex flex-col items-center justify-center gap-1.5 border-l-2 border-charcoal/10 bg-gradient-to-b from-[var(--hl-green)]/80 to-[var(--hl-green)]/45 px-4 py-6 md:py-7">
                <CheckIcon className="h-6 w-6 md:h-7 md:w-7" />
                <span className="text-center text-base font-extrabold uppercase tracking-[0.05em] text-charcoal md:text-xl">
                  LifeTap
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-charcoal/50 md:text-xs">
                  Instant · GPS in SMS · Everyone alerted
                </span>
              </div>
            </div>

            {/* Comparison rows */}
            <div className="divide-y divide-charcoal/[0.06]">
              {COMPARISON_ROWS.map((row, i) => (
                <div
                  key={row.bad}
                  className="grid grid-cols-2 transition-colors hover:bg-charcoal/[0.015]"
                >
                  <div className="flex items-center gap-3 border-r border-charcoal/[0.06] bg-red-50/50 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
                    <CrossIcon />
                    <p className="text-sm font-semibold leading-snug text-red-900/75 sm:text-base">
                      {row.bad}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 bg-[var(--hl-green)]/30 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
                    <CheckIcon />
                    <p className="text-sm font-bold leading-snug text-charcoal sm:text-base">
                      {row.good}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom callout */}
            <div className="grid grid-cols-2 border-t-2 border-charcoal/10">
              <div className="bg-red-100/60 px-4 py-5 text-center sm:px-6 sm:py-6">
                <p className="text-2xl font-extrabold tracking-tight text-red-700 md:text-3xl">Minutes</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-red-600/70">
                  Typical response delay
                </p>
              </div>
              <div className="border-l-2 border-charcoal/10 bg-[var(--hl-green)]/55 px-4 py-5 text-center sm:px-6 sm:py-6">
                <p className="text-2xl font-extrabold tracking-tight text-charcoal md:text-3xl">&lt;10 sec</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-charcoal/50">
                  LifeTap dispatch time
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
