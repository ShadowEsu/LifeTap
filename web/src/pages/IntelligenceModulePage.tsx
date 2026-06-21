import { Link, useParams } from "react-router-dom";
import { getModule } from "../data/intelligenceModules";

export function IntelligenceModulePage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const mod = moduleId ? getModule(moduleId) : undefined;

  if (!mod) {
    return (
      <div className="p-5">
        <p className="text-lt-dim">Module not found.</p>
        <Link to="/intelligence" className="text-lt-accent text-sm mt-2 inline-block">
          ← Back to directory
        </Link>
      </div>
    );
  }

  const dashboardLink =
    mod.id === "scrapers" || mod.id === "risk-engine"
      ? "/"
      : mod.id === "briefs"
        ? "/"
        : mod.id === "press-classifier"
          ? "/"
          : "/system";

  return (
    <div className="flex-1 overflow-y-auto p-5 max-w-2xl">
      <Link to="/intelligence" className="font-mono text-xs text-lt-faint hover:text-lt-accent">
        ← Intelligence directory
      </Link>
      <h1 className="text-xl font-bold mt-3">{mod.title}</h1>
      <p className="font-mono text-xs text-lt-accent mt-1">{mod.importance} · {mod.status}{mod.model ? ` · ${mod.model}` : ""}</p>

      <div className="lt-card p-4 mt-5 space-y-4">
        <section>
          <h3 className="lt-label mb-2">What it does</h3>
          <p className="text-sm text-lt-dim leading-relaxed">{mod.description}</p>
        </section>
        <section>
          <h3 className="lt-label mb-2">Why it matters</h3>
          <p className="text-sm text-lt-dim leading-relaxed">
            {mod.importance === "Critical"
              ? "Core to LifeTap's safety promise — without this, alerts and briefs lack real-world context."
              : mod.importance === "High"
                ? "Directly improves decision-making before you travel or press the alert button."
                : "Quality and trust layer — ensures AI outputs stay accurate over time."}
          </p>
        </section>
        <section>
          <h3 className="lt-label mb-2">Where you'll see it</h3>
          <p className="text-sm font-medium">{mod.usedIn}</p>
        </section>
      </div>

      <Link
        to={dashboardLink}
        className="inline-flex mt-5 rounded-lg bg-lt-accent text-[#00231a] font-semibold px-4 py-2.5 text-sm hover:opacity-90"
      >
        Open in dashboard →
      </Link>
    </div>
  );
}
