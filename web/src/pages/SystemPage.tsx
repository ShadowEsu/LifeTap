export function SystemPage() {
  return (
    <div className="flex flex-col flex-1 overflow-y-auto p-5 max-w-2xl">
      <h1 className="text-lg font-bold">System</h1>
      <p className="font-mono text-xs text-lt-faint mt-1 mb-5">platform · integrations</p>
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[["<1s", "Buzzer"], ["2", "Channels"], ["7", "Stack"]].map(([v, l]) => (
          <div key={l} className="lt-kpi text-center">
            <p className="text-xl font-bold text-lt-accent">{v}</p>
            <p className="lt-label mt-1">{l}</p>
          </div>
        ))}
      </div>
      <div className="lt-card p-4 mb-4">
        <p className="lt-label mb-2">Architecture</p>
        <p className="text-sm text-lt-dim leading-relaxed">
          Arduino → Pi → Twilio. Web app → FastAPI → AI brief + Arize. IndexedDB local-first.
        </p>
      </div>
      <p className="font-mono text-[10px] text-lt-faint text-center mt-8 uppercase tracking-widest">
        Berkeley Hackathon 2026
      </p>
    </div>
  );
}
