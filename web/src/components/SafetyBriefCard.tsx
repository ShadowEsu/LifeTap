import { Link } from "react-router-dom";
import type { BriefCache } from "../db";

function Skeleton() {
  return (
    <div className="lt-card p-4 animate-pulse space-y-3">
      <div className="h-3 w-24 bg-lt-border rounded" />
      <div className="h-16 bg-lt-panel2 rounded" />
    </div>
  );
}

type Props = { loading: boolean; brief: BriefCache | null };

export function SafetyBriefCard({ loading, brief }: Props) {
  if (loading || !brief) return <Skeleton />;

  return (
    <div className="lt-card">
      <div className="flex items-center px-4 py-3.5 border-b border-lt-border">
        <h3 className="text-[13px] font-semibold">AI Safety Brief</h3>
        <span className="lt-label ml-auto">
          {brief.ai_enhanced
            ? `${brief.ai_provider ?? "gemini"} · live`
            : brief.ai_provider
              ? `${brief.ai_provider} · brief`
              : "local baseline"}
        </span>
      </div>
      <div className="p-4">
        <ul className="space-y-2.5">
          {brief.headlines.map((h, i) => (
            <li key={i} className="grid grid-cols-[18px_1fr] gap-2.5 text-[13px] leading-snug">
              <span className="w-1.5 h-1.5 rounded-full bg-lt-accent mt-2" />
              {h}
            </li>
          ))}
        </ul>
        {brief.top_concerns && brief.top_concerns.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {brief.top_concerns.map((c) => (
              <span key={c} className="font-mono text-[10px] px-2 py-0.5 rounded border border-lt-border bg-lt-panel2 text-lt-dim">
                {c}
              </span>
            ))}
          </div>
        )}
        <div className="mt-3.5 p-3 bg-lt-accent-dim border border-[rgba(0,214,143,0.25)] rounded-lg">
          <span className="lt-label text-lt-accent block mb-1">Summary</span>
          <p className="text-[12.5px] leading-relaxed">{brief.ai_summary}</p>
        </div>
        <p className="font-mono text-[10px] text-lt-faint mt-2">Weather: {brief.weather_hazard}</p>
        <Link to="/intelligence/briefs" className="font-mono text-[10px] text-lt-accent mt-2 inline-block hover:underline">
          ai briefs module →
        </Link>
      </div>
    </div>
  );
}

export function KpiStrip({
  riskScore,
  eventCount,
  alertCount,
}: {
  riskScore: number;
  eventCount: number;
  alertCount: number;
}) {
  const kpis = [
    { label: "Risk score", val: riskScore, delta: "−6", down: true },
    { label: "Incidents · 2km · 24h", val: eventCount, delta: "+3", down: false },
    { label: "Alerts · 24h", val: alertCount, delta: "0", down: true },
    { label: "Brief latency · p95", val: "412", suffix: "ms", down: true },
  ];

  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
      {kpis.map((k) => (
        <div key={k.label} className="lt-kpi">
          <p className="lt-label">{k.label}</p>
          <p className="text-2xl font-semibold mt-1.5 tracking-tight flex items-baseline gap-1.5">
            {k.val}
            {k.suffix && <span className="text-[11px] font-mono text-lt-faint">{k.suffix}</span>}
            <span className={`text-[11px] font-mono ${k.down ? "text-lt-accent" : "text-lt-danger"}`}>
              {k.delta}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}
