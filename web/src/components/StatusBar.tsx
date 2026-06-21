import { useAppStore } from "../store/appStore";

export function StatusBar() {
  const { geo } = useAppStore();
  const syncLabel = geo.lastSync
    ? new Date(geo.lastSync).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })
    : "—";

  return (
    <header className="flex items-center justify-between gap-3 px-4 py-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 md:px-6">
      <div className="flex items-center gap-2 min-w-0">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          System online
        </span>
        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">{geo.city}</span>
      </div>
      <span className="text-[11px] text-slate-500 dark:text-slate-400 shrink-0">GPS {syncLabel}</span>
    </header>
  );
}
