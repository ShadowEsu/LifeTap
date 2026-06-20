import ScrollReveal from "@/components/ui/ScrollReveal";

const BENEFITS = [
  {
    title: "20% off launch price",
    detail: "Locked in at signup. Never changes.",
    bg: "bg-cream",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2l1.8 5.4H17l-4.9 3.6 1.9 5.4L9 13l-5 3.4 1.9-5.4L1 7.4h6.2z" fill="#E27B3C" />
      </svg>
    ),
  },
  {
    title: "First devices shipped",
    detail: "Before any public sale goes live.",
    bg: "bg-cream",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 1l2 6h6l-5 3.5 1.9 6L9 13 4.1 16.5 6 10.5 1 7h6z" stroke="#E27B3C" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Free priority shipping",
    detail: "Expedited, tracked, fully insured.",
    bg: "bg-cream",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="10" width="14" height="6" rx="1.5" stroke="#E27B3C" strokeWidth="1.4" />
        <path d="M6 10V7a3 3 0 016 0v3" stroke="#E27B3C" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Extended 2-year warranty",
    detail: "Double the standard coverage.",
    bg: "bg-cream-dark",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2C5.13 2 2 5.13 2 9s3.13 7 7 7 7-3.13 7-7-3.13-7-7-7zm0 3v4l3 3" stroke="#E27B3C" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Lifetime firmware updates",
    detail: "Your device gets better over time.",
    bg: "bg-cream-dark",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M4 9l4 4 6-7" stroke="#E27B3C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Beta testing access",
    detail: "Shape the product before launch.",
    bg: "bg-cream-dark",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="6.5" stroke="#E27B3C" strokeWidth="1.4" />
        <path d="M6 9l2.5 2.5L12 6.5" stroke="#E27B3C" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function WaitlistBenefits() {
  return (
    <section className="bg-cream px-6 py-[140px] md:px-[52px]">
      <div className="mx-auto max-w-[1080px]">
        <ScrollReveal className="mb-[72px] flex flex-wrap items-end justify-between gap-10">
          <div>
            <span className="mb-4 block text-[10px] font-bold uppercase tracking-[0.22em] text-amber">
              Waitlist Perks
            </span>
            <h2 className="font-display text-[clamp(36px,5vw,68px)] font-extrabold leading-[1.02] tracking-[-0.02em] text-charcoal">
              Join early.
              <br />
              <em className="font-light not-italic">Get more.</em>
            </h2>
          </div>
          <p className="max-w-[320px] text-[15px] leading-[1.75] text-charcoal/48">
            Limited spots. First-come, first-served. We&apos;re shipping to waitlist
            members before public launch.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-0.5 bg-charcoal/[0.08] md:grid-cols-3">
          {BENEFITS.map((benefit, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div className={`${benefit.bg} p-9 px-9 md:px-9`}>
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-amber/20 bg-amber/10">
                  {benefit.icon}
                </div>
                <div className="mb-2 font-display text-xl font-extrabold tracking-[-0.01em] text-charcoal">
                  {benefit.title}
                </div>
                <div className="text-sm leading-relaxed text-charcoal/48">{benefit.detail}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
