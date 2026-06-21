import { useEffect, useState } from "react";
import { db, type PressRecord, type RouteRecord, type RiskPing } from "../db";
import { buildTimeline, type TimelineItem } from "../lib/riskScore";

export function HistoryPage() {
  const [groups, setGroups] = useState<[string, TimelineItem[]][]>([]);

  useEffect(() => {
    const load = async () => {
      const [presses, routes, risks] = await Promise.all([
        db.presses.toArray(),
        db.route_history.toArray(),
        db.risk_pings.toArray(),
      ]);
      setGroups(buildTimeline(presses, routes, risks));
    };
    load();
    window.addEventListener("lifetap-db-updated", load);
    return () => window.removeEventListener("lifetap-db-updated", load);
  }, []);

  return (
    <div className="flex flex-col flex-1 overflow-y-auto p-5 max-w-3xl">
      <h1 className="text-lg font-bold">Timeline</h1>
      <p className="font-mono text-xs text-lt-faint mt-1 mb-5">presses · routes · risk_events</p>
      {groups.length === 0 ? (
        <div className="lt-card p-8 text-center text-lt-dim text-sm">No activity yet.</div>
      ) : (
        groups.map(([day, items]) => (
          <section key={day} className="mb-6">
            <p className="lt-label mb-2">{day}</p>
            <div className="lt-card divide-y divide-lt-border">
              {items.map((item, i) => (
                <TimelineRow key={i} item={item} />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}

function TimelineRow({ item }: { item: TimelineItem }) {
  if (item.type === "press") {
    const p = item.data as PressRecord;
    return (
      <div className="px-4 py-3 text-sm">
        <span className="font-medium">{p.fired ? "Alert sent" : "Press cancelled"}</span>
        <span className="font-mono text-xs text-lt-faint ml-2">{new Date(p.timestamp).toLocaleTimeString()}</span>
      </div>
    );
  }
  if (item.type === "route") {
    const r = item.data as RouteRecord;
    return (
      <div className="px-4 py-3 text-sm">
        <span className="font-medium">Route: </span>
        <span className="text-lt-dim">{r.destination_label}</span>
      </div>
    );
  }
  const r = item.data as RiskPing;
  return (
    <div className="px-4 py-3 text-sm">
      <span className="font-medium">{r.title}</span>
      <span className="font-mono text-xs text-lt-faint ml-2">{r.category}</span>
    </div>
  );
}
