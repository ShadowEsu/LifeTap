import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AlertEntry, formatTime, getAlerts } from "../lib/alerts";
import { db, type PressRecord, type RiskPing } from "../db";

export function RecentHistory() {
  const [items, setItems] = useState<{ label: string; sub: string; tone: string }[]>([]);

  useEffect(() => {
    const load = async () => {
      const [presses, risks] = await Promise.all([
        db.presses.orderBy("timestamp").reverse().limit(3).toArray(),
        db.risk_pings.orderBy("timestamp").reverse().limit(2).toArray(),
      ]);
      const legacy = getAlerts().slice(0, 2);

      const rows: { label: string; sub: string; tone: string; ts: number }[] = [];

      for (const p of presses) {
        rows.push({
          label: (p as PressRecord).fired ? "Alert fired" : "Press cancelled",
          sub: formatTime((p as PressRecord).timestamp),
          tone: (p as PressRecord).fired ? "text-dash-red" : "text-dash-dim",
          ts: new Date((p as PressRecord).timestamp).getTime(),
        });
      }
      for (const r of risks) {
        rows.push({
          label: (r as RiskPing).title,
          sub: (r as RiskPing).category,
          tone: "text-dash-blue",
          ts: new Date((r as RiskPing).timestamp).getTime(),
        });
      }
      for (const a of legacy) {
        rows.push({
          label: (a as AlertEntry).source === "app" ? "Legacy alert" : "Hardware ping",
          sub: formatTime((a as AlertEntry).createdAt),
          tone: "text-dash-amber",
          ts: new Date((a as AlertEntry).createdAt).getTime(),
        });
      }

      rows.sort((a, b) => b.ts - a.ts);
      setItems(rows.slice(0, 5).map(({ label, sub, tone }) => ({ label, sub, tone })));
    };
    load();
    window.addEventListener("lifetap-db-updated", load);
    return () => window.removeEventListener("lifetap-db-updated", load);
  }, []);

  if (items.length === 0) {
    return (
      <p className="text-sm text-dash-dim">
        No activity yet.{" "}
        <Link to="/history" className="text-dash-blue hover:underline">
          View history →
        </Link>
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex justify-between items-center py-2 border-b border-dash-border last:border-0">
          <span className={`text-sm font-medium ${item.tone}`}>{item.label}</span>
          <span className="text-[11px] font-mono text-dash-dim">{item.sub}</span>
        </li>
      ))}
      <Link to="/history" className="text-xs text-dash-blue hover:underline inline-block pt-1">
        Full timeline →
      </Link>
    </ul>
  );
}
