/** Top 3 crisis stats shown on homepage */
export const PROBLEM_STATS = [
  {
    value: "534K",
    label: "Missing person records entered in the US (2024)",
    source: "FBI NCIC",
    accent: "pink" as const,
  },
  {
    value: "59K+",
    label: "Deaths in the Turkey–Syria earthquake (Feb 2023)",
    source: "EM-DAT",
    accent: "yellow" as const,
  },
  {
    value: "41,400",
    label: "US seniors who died from falls in 2023",
    source: "CDC NCHS",
    accent: "green" as const,
  },
] as const;

export const PRODUCT_STATS = [
  { end: 10, prefix: "<", suffix: "s", label: "Response time" },
  { end: 5, prefix: "", suffix: "m", label: "GPS accuracy" },
  { end: 12, prefix: "", suffix: "hr", label: "Battery life" },
  { end: 80, prefix: "$", suffix: "", label: "Total cost" },
] as const;

export const COMPARISON_ROWS = [
  { bad: "Unlock phone, find app", good: "One press" },
  { bad: "No auto location", good: "GPS in every SMS" },
  { bad: "Minutes to hours", good: "Under 10 seconds" },
  { bad: "$20–50/month", good: "$80 one-time" },
  { bad: "Single 911 call", good: "Alerts 3+ contacts at once" },
  { bad: "20× less accurate location", good: "5m GPS · 3.2m tested" },
] as const;
