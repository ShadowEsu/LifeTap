"use client";

import { useState } from "react";

export default function DiagramTabs({
  diagrams,
}: {
  diagrams: readonly { id: string; title: string; body: string }[];
}) {
  const [active, setActive] = useState(diagrams[0]?.id ?? "");

  const current = diagrams.find((d) => d.id === active) ?? diagrams[0];

  return (
    <div className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#0a1528]">
      <div className="flex gap-1 overflow-x-auto border-b border-white/[0.06] p-2">
        {diagrams.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setActive(d.id)}
            className={`shrink-0 rounded-md px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors sm:text-[11px] ${
              active === d.id
                ? "bg-[var(--hl-yellow)] text-charcoal"
                : "text-cream/45 hover:text-cream/70"
            }`}
          >
            {d.title}
          </button>
        ))}
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[9px] leading-relaxed text-[rgba(147,197,253,0.85)] sm:text-[10px] md:text-[11px]">
        {current?.body}
      </pre>
    </div>
  );
}
