"use client";

function FlowNode({
  label,
  children,
  bg,
  border,
}: {
  label: string;
  children: React.ReactNode;
  bg: string;
  border?: string;
}) {
  return (
    <div className="flex shrink-0 flex-col items-center gap-1.5">
      <div
        className="flex h-[34px] w-[34px] items-center justify-center rounded-full"
        style={{ background: bg, border: border ? `1px solid ${border}` : undefined }}
      >
        {children}
      </div>
      <span className="text-[9px] font-semibold uppercase tracking-[0.1em] text-charcoal/35">
        {label}
      </span>
    </div>
  );
}

function FlowLine({ color, delay }: { color: string; delay: string }) {
  return (
    <div
      className="relative mb-4 h-px flex-1 overflow-hidden"
      style={{
        background: `repeating-linear-gradient(90deg, ${color} 0, ${color} 5px, transparent 5px, transparent 10px)`,
      }}
    >
      <div
        className="absolute -top-px h-[3px] w-3 rounded-sm"
        style={{
          background: color.replace(/[\d.]+\)$/, "1)"),
          animation: `signal-dot 1.4s linear infinite ${delay}`,
        }}
      />
    </div>
  );
}

export default function HeroSignalFlow() {
  return (
    <div className="mb-8 border-y border-charcoal/[0.07] py-[18px]">
      <div className="flex items-center gap-0">
        <FlowNode label="Press" bg="#E27B3C">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="5" fill="white" opacity="0.9" />
          </svg>
        </FlowNode>

        <FlowLine color="rgba(226,123,60,0.5)" delay="0s" />

        <FlowNode label="GPS" bg="#0B1628" border="rgba(59,130,246,0.4)">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="2.5" stroke="#3B82F6" strokeWidth="1.2" />
            <path d="M7 2v2M7 10v2M2 7h2M10 7h2" stroke="#3B82F6" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </FlowNode>

        <FlowLine color="rgba(59,130,246,0.5)" delay="0.7s" />

        <FlowNode label="Twilio" bg="#0B1628" border="rgba(59,130,246,0.4)">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="2" y="3" width="10" height="8" rx="1.5" stroke="#3B82F6" strokeWidth="1.2" />
            <path d="M2 5l5 4 5-4" stroke="#3B82F6" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </FlowNode>

        <FlowLine color="rgba(77,184,138,0.5)" delay="1.4s" />

        <FlowNode label="Contacts" bg="#4DB88A">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M9 8c2 .5 3 1.5 3 3H2c0-1.5 1-2.5 3-3"
              stroke="white"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="7" cy="5" r="2.5" stroke="white" strokeWidth="1.2" />
          </svg>
        </FlowNode>
      </div>
    </div>
  );
}
