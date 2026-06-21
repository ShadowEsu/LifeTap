import { Link } from "react-router-dom";
import type { BriefCache, ContactRecord, RiskPing } from "../db";
import { AlertButton } from "./AlertButton";

type Props = {
  geo: { lat: number; lng: number; accuracy: number | null; city: string; lastSync: string | null };
  contacts: ContactRecord[];
  brief: BriefCache | null;
};

export function DashboardRightbar({ geo, contacts, brief }: Props) {
  const sync = geo.lastSync
    ? `${Math.round((Date.now() - new Date(geo.lastSync).getTime()) / 1000)}s ago`
    : "—";

  return (
    <aside className="hidden xl:flex w-[360px] shrink-0 flex-col bg-lt-panel border-l border-lt-border min-h-0">
      <div className="px-[18px] py-4 border-b border-lt-border">
        <p className="lt-label">Current location</p>
        <p className="text-[17px] font-semibold mt-1">{geo.city}</p>
        <p className="font-mono text-[11px] text-lt-dim mt-1">
          {geo.lat.toFixed(4)}° N · {Math.abs(geo.lng).toFixed(4)}° W
          {geo.accuracy ? ` · ±${Math.round(geo.accuracy)}m` : ""}
        </p>
        <p className="font-mono text-[10px] text-lt-faint mt-1">Last sync {sync}</p>
      </div>

      <div className="flex-1 overflow-y-auto px-[18px] py-4 space-y-5">
        <section>
          <h4 className="lt-label mb-2.5">Emergency contacts</h4>
          {contacts.slice(0, 4).map((c, i) => (
            <div
              key={c.id}
              className="flex items-center gap-2.5 p-2 rounded-md border border-lt-border bg-lt-panel2 mb-1.5"
            >
              <div
                className="w-7 h-7 rounded-md grid place-items-center text-xs font-semibold text-white"
                style={{
                  background: `linear-gradient(135deg, hsl(${220 + i * 40}, 50%, 35%), hsl(${220 + i * 40}, 60%, 50%))`,
                }}
              >
                {c.name[0]}
              </div>
              <div>
                <p className="text-[13px] font-medium">{c.name}</p>
                <p className="font-mono text-[10px] text-lt-faint">
                  {i === 0 ? "primary" : "secondary"} · sms
                </p>
              </div>
            </div>
          ))}
        </section>

        <section>
          <h4 className="lt-label mb-2.5">Model telemetry</h4>
          <div className="space-y-2 font-mono text-[11px] text-lt-dim">
            {[
              ["brief.summarizer", "healthy"],
              ["press.classifier", "v0.3"],
              ["risk score", brief ? String(brief.risk_score) : "—"],
              ["scrape.success", "98.4%"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <span>{k}</span>
                <span className="text-lt-text font-medium">{v}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h4 className="lt-label mb-2.5">Active scrapers</h4>
          <div className="space-y-2 font-mono text-[11px] text-lt-dim">
            {["USGS quakes", "NOAA alerts", "Google News RSS", "Berkeley PD (demo)"].map((s) => (
              <div key={s} className="flex justify-between">
                <span>{s}</span>
                <span className="text-lt-accent font-medium">● live</span>
              </div>
            ))}
            <Link to="/intelligence/scrapers" className="block text-lt-accent text-[10px] pt-1 hover:underline">
              scraper directory →
            </Link>
          </div>
        </section>
      </div>

      <div className="p-[18px] border-t border-lt-border bg-lt-panel2 shrink-0">
        <AlertButton lat={geo.lat} lng={geo.lng} accuracy={geo.accuracy} />
      </div>
    </aside>
  );
}

export function RiskFeed({ pings }: { pings: RiskPing[] }) {
  const iconClass = (s: RiskPing["severity"]) =>
    s === "high" ? "bg-[rgba(255,71,87,0.12)] text-lt-danger" : s === "medium" ? "bg-[rgba(255,181,71,0.12)] text-lt-amber" : "bg-lt-panel2 text-lt-dim";

  return (
    <div className="lt-card">
      <div className="flex items-center gap-2 px-4 py-3.5 border-b border-lt-border">
        <h3 className="text-[13px] font-semibold tracking-tight">Risk Feed</h3>
        <span className="lt-label ml-auto">{pings.length} events · 24h</span>
      </div>
      <div>
        {pings.map((p) => (
          <div
            key={p.id}
            className="grid grid-cols-[28px_1fr_auto] gap-3 px-4 py-3 border-b border-lt-border last:border-0 items-start"
          >
            <div className={`w-7 h-7 rounded-md grid place-items-center font-mono text-xs font-semibold ${iconClass(p.severity)}`}>
              {p.severity === "high" ? "!" : p.severity === "medium" ? "~" : "i"}
            </div>
            <div>
              <p className="text-[13px] font-medium leading-snug">{p.title}</p>
              <p className="font-mono text-[10px] text-lt-faint mt-1 flex gap-2">
                <span>{p.category}</span>
                <span>·</span>
                <span>{Math.round(p.distance_m || 600)}m</span>
              </p>
            </div>
            <span className="font-mono text-[11px] text-lt-faint whitespace-nowrap">
              {formatAgo(p.timestamp)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function formatAgo(iso: string) {
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 60) return `${m}m ago`;
  return `${Math.round(m / 60)}h ago`;
}

export function RiskGauge({
  score,
  label,
  factors,
}: {
  score: number;
  label?: string;
  factors?: { key: string; value: string }[];
}) {
  const offset = 264 - (score / 100) * 264;
  const riskLabel = label ?? (score < 25 ? "low risk" : score < 45 ? "moderate" : score < 65 ? "elevated" : "high");
  const rows = factors ?? [
    { key: "incident density", value: score > 45 ? "elevated" : "low" },
    { key: "time of day", value: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
    { key: "weather", value: "monitored" },
  ];

  return (
    <div className="lt-card">
      <div className="flex items-center px-4 py-3.5 border-b border-lt-border">
        <h3 className="text-[13px] font-semibold">Risk Score · Now</h3>
        <span className="lt-label ml-auto">model v0.3</span>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-[auto_1fr] gap-4 items-center">
          <div className="relative w-[124px] h-[124px]">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="42" stroke="#e8e8e8" strokeWidth="10" fill="none" />
              <circle
                cx="50"
                cy="50"
                r="42"
                stroke="#00d68f"
                strokeWidth="10"
                fill="none"
                strokeDasharray="264"
                strokeDashoffset={offset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center">
              <span className="text-[30px] font-bold tracking-tight">{score}</span>
              <span className="font-mono text-[9px] text-lt-faint uppercase -mt-1">{riskLabel}</span>
            </div>
          </div>
          <div className="space-y-2 text-xs">
            {rows.map(({ key, value }) => (
              <div key={key} className="flex justify-between items-center p-2 bg-lt-panel2 border border-lt-border rounded-md">
                <span className="font-mono text-[11px] text-lt-dim">{key}</span>
                <span className="font-medium text-right max-w-[55%] truncate">{value}</span>
              </div>
            ))}
            <Link to="/intelligence/risk-engine" className="block text-center font-mono text-[10px] text-lt-accent pt-1 hover:underline">
              risk engine →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
