import { db } from "../db";

type Props = {
  riskScore: number;
  eventCount: number;
  contactCount: number;
  alertCount: number;
};

export function MetricCards({ riskScore, eventCount, contactCount, alertCount }: Props) {
  const cards = [
    { label: "Press-risk", value: riskScore, suffix: "/100", color: "text-dash-blue" },
    { label: "Risk events", value: eventCount, suffix: " nearby", color: "text-white" },
    { label: "Contacts", value: contactCount, suffix: "", color: "text-white" },
    { label: "Alerts 24h", value: alertCount, suffix: "", color: "text-dash-amber" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {cards.map((c) => (
        <div key={c.label} className="dash-card p-4">
          <p className="dash-label mb-2">{c.label}</p>
          <p className={`dash-metric ${c.color}`}>
            {c.value}
            <span className="text-sm font-medium text-dash-muted">{c.suffix}</span>
          </p>
        </div>
      ))}
    </div>
  );
}

export async function fetchDashboardMetrics() {
  const [events, contacts, presses] = await Promise.all([
    db.risk_pings.toArray(),
    db.contacts.count(),
    db.presses.toArray(),
  ]);
  const dayAgo = Date.now() - 86400000;
  const alerts24h = presses.filter(
    (p) => p.fired && new Date(p.timestamp).getTime() > dayAgo
  ).length;
  return { eventCount: events.length, contactCount: contacts, alertCount: alerts24h };
}
