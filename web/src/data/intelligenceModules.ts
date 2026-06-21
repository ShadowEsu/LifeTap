export type IntelligenceModule = {
  id: string;
  title: string;
  importance: "Critical" | "High" | "Medium";
  description: string;
  path: string;
  usedIn: string;
  status: "live" | "beta" | "planned";
  model?: string;
};

export const INTELLIGENCE_MODULES: IntelligenceModule[] = [
  {
    id: "risk-engine",
    title: "Risk Engine",
    importance: "Critical",
    description:
      "Aggregates geospatial incidents, scraped news, time-of-day, and proximity into your live 0–100 risk score. AI refines the baseline when configured.",
    path: "/intelligence/risk-engine",
    usedIn: "Dashboard → Risk Score · KPI strip",
    status: "live",
    model: "v0.3 + AI refine",
  },
  {
    id: "briefs",
    title: "AI Briefs",
    importance: "High",
    description:
      "Summarizes nearby headlines, weather, and hazards into a calm 2–3 sentence safety briefing. Powered by OpenAI with token compression.",
    path: "/intelligence/briefs",
    usedIn: "Dashboard → AI Safety Brief card",
    status: "live",
    model: "gpt-4o-mini",
  },
  {
    id: "press-classifier",
    title: "Press Classifier",
    importance: "High",
    description:
      "Estimates probability of an accidental alert press within 30 minutes based on hold duration, time of day, and movement patterns.",
    path: "/intelligence/press-classifier",
    usedIn: "Alert button → 5s cancel window",
    status: "beta",
    model: "v0.3 heuristic",
  },
  {
    id: "scrapers",
    title: "Scrapers",
    importance: "Critical",
    description:
      "Ingests USGS earthquakes, NOAA weather alerts, and Google News RSS for local crime, fire, traffic, and public-health headlines near you.",
    path: "/intelligence/scrapers",
    usedIn: "Dashboard → Live Risk Map · Risk Feed",
    status: "live",
  },
  {
    id: "evals",
    title: "Evals",
    importance: "Medium",
    description:
      "Factuality and usefulness scoring for AI briefs. Tracks regression on hand-labeled scenarios before model updates ship.",
    path: "/intelligence/evals",
    usedIn: "System → model telemetry",
    status: "planned",
  },
];

export function getModule(id: string) {
  return INTELLIGENCE_MODULES.find((m) => m.id === id);
}
