import { Link } from "react-router-dom";
import { INTELLIGENCE_MODULES } from "../data/intelligenceModules";

const IMP = {
  Critical: "text-lt-danger",
  High: "text-lt-amber",
  Medium: "text-lt-dim",
};

export function IntelligenceHubPage() {
  return (
    <div className="flex-1 overflow-y-auto p-5 max-w-4xl">
      <h1 className="text-lg font-bold">Intelligence Directory</h1>
      <p className="font-mono text-xs text-lt-faint mt-1 mb-6">
        AI subsystems · importance · where they appear in LifeTap
      </p>
      <div className="space-y-3">
        {INTELLIGENCE_MODULES.map((m) => (
          <Link
            key={m.id}
            to={m.path}
            className="lt-card block p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-2">
              <h2 className="font-semibold text-sm">{m.title}</h2>
              <span className={`font-mono text-[10px] uppercase ${IMP[m.importance]}`}>{m.importance}</span>
              <span className="font-mono text-[10px] text-lt-faint ml-auto">{m.status}</span>
            </div>
            <p className="text-sm text-lt-dim leading-relaxed">{m.description}</p>
            <p className="font-mono text-[10px] text-lt-accent mt-2">Used in: {m.usedIn}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
