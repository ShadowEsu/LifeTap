import { Link } from "react-router-dom";
import { INTELLIGENCE_MODULES } from "../data/intelligenceModules";

const IMP = {
  Critical: "text-lt-danger bg-[rgba(255,71,87,0.1)] border-[rgba(255,71,87,0.2)]",
  High: "text-lt-amber bg-[rgba(255,181,71,0.1)] border-[rgba(255,181,71,0.2)]",
  Medium: "text-lt-dim bg-lt-panel2 border-lt-border",
};

export function IntelligenceSection() {
  return (
    <div className="lt-card">
      <div className="flex items-center px-4 py-3.5 border-b border-lt-border">
        <h3 className="text-[13px] font-semibold">AI Intelligence</h3>
        <Link to="/intelligence" className="lt-label ml-auto hover:text-lt-accent">
          full directory →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-4">
        {INTELLIGENCE_MODULES.map((m) => (
          <Link
            key={m.id}
            to={m.path}
            className="block p-3 rounded-lg border border-lt-border bg-lt-panel2 hover:border-lt-border-hi transition-colors"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <p className="text-[13px] font-semibold">{m.title}</p>
              <span className={`font-mono text-[9px] uppercase px-1.5 py-0.5 rounded border shrink-0 ${IMP[m.importance]}`}>
                {m.importance}
              </span>
            </div>
            <p className="text-xs text-lt-dim leading-relaxed line-clamp-2">{m.description}</p>
            <p className="font-mono text-[10px] text-lt-faint mt-2">{m.usedIn}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
