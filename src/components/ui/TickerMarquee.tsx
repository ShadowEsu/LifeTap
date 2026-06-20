import { TICKER_ITEMS } from "@/constants/copy";

export default function TickerMarquee() {
  const row = (
    <div className="flex shrink-0 items-center gap-12 px-12">
      {TICKER_ITEMS.map((item, i) => (
        <span
          key={i}
          className="flex items-center gap-12 whitespace-nowrap text-sm font-extrabold uppercase tracking-[0.08em] text-charcoal/75 md:text-base"
        >
          {item}
          <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--hl-yellow)]" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-y-2 border-charcoal/[0.08] bg-[var(--hl-yellow)]/25 py-5 md:py-6">
      <div className="flex w-max animate-ticker">
        {row}
        {row}
      </div>
    </div>
  );
}
