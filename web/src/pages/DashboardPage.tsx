import { useEffect, useState } from "react";
import { db } from "../db";
import { bootstrapDashboard } from "../lib/dashboardInit";
import { loadSafetyBrief, clearBriefCache } from "../lib/briefService";
import { type PlaceResult } from "../lib/nominatim";
import { useAppStore } from "../store/appStore";
import { fetchDashboardMetrics } from "../components/MetricCards";
import { MapCard } from "../components/MapCard";
import { SearchBar } from "../components/SearchBar";
import { SafetyBriefCard, KpiStrip } from "../components/SafetyBriefCard";
import { DashboardRightbar, RiskFeed, RiskGauge } from "../components/DashboardPanels";
import { AlertButton } from "../components/AlertButton";
import { AlertSentScreen } from "../components/AlertSentScreen";
import { IntelligenceSection } from "../components/IntelligenceSection";
import type { ContactRecord } from "../db";

export function DashboardPage() {
  const store = useAppStore();
  const {
    geo,
    brief,
    briefLoading,
    riskPings,
    alertSent,
    setGeo,
    setBrief,
    setBriefLoading,
    setRiskPings,
    setAlertSent,
  } = store;

  const [metrics, setMetrics] = useState({ eventCount: 0, contactCount: 0, alertCount: 0 });
  const [contacts, setContacts] = useState<ContactRecord[]>([]);

  useEffect(() => {
    bootstrapDashboard(setGeo, setRiskPings, setBrief, setBriefLoading).then(async () => {
      setMetrics(await fetchDashboardMetrics());
      setContacts(await db.contacts.orderBy("priority").toArray());
    });
    const fn = async () => {
      setMetrics(await fetchDashboardMetrics());
      setContacts(await db.contacts.orderBy("priority").toArray());
    };
    window.addEventListener("lifetap-db-updated", fn);
    return () => window.removeEventListener("lifetap-db-updated", fn);
  }, []);

  const refreshBrief = async () => {
    await clearBriefCache();
    setBriefLoading(true);
    try {
      setBrief(await loadSafetyBrief(geo.lat, geo.lng, geo.city));
      setRiskPings(await db.risk_pings.toArray());
    } finally {
      setBriefLoading(false);
    }
  };

  const onDestination = async (place: PlaceResult) => {
    setGeo({ lat: place.lat, lng: place.lng, city: place.label.split(",")[0], lastSync: new Date().toISOString() });
    await db.route_history.add({
      id: `route-${Date.now()}`,
      timestamp: new Date().toISOString(),
      destination_label: place.label,
      start_lat: geo.lat,
      start_lng: geo.lng,
      end_lat: place.lat,
      end_lng: place.lng,
      time_of_day: new Date().toLocaleTimeString(),
      brief_generated: true,
    });
    window.dispatchEvent(new Event("lifetap-db-updated"));
    setBriefLoading(true);
    try {
      setBrief(await loadSafetyBrief(place.lat, place.lng, place.label));
      setRiskPings(await db.risk_pings.toArray());
    } finally {
      setBriefLoading(false);
    }
  };

  if (alertSent) {
    return <AlertSentScreen onDone={() => setAlertSent(false)} />;
  }

  return (
    <div className="flex flex-1 min-h-0">
      <section className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center gap-3 px-5 py-3.5 border-b border-lt-border bg-lt-bg shrink-0">
          <div className="font-mono text-xs text-lt-faint flex items-center gap-2">
            <span>LifeTap</span>
            <span>/</span>
            <span>{geo.city.split(",")[0]}</span>
            <span>/</span>
            <span className="text-lt-text">Dashboard</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={refreshBrief}
              className="hidden sm:inline-flex text-xs font-mono text-lt-dim border border-lt-border rounded-md px-2 py-1 hover:bg-lt-panel2"
            >
              Refresh AI
            </button>
            <div className="w-full max-w-xs hidden sm:block">
              <SearchBar onSelect={onDestination} />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <KpiStrip
            riskScore={brief?.risk_score ?? 0}
            eventCount={metrics.eventCount}
            alertCount={metrics.alertCount}
          />

          <div className="lt-card overflow-hidden">
            <div className="flex items-center px-4 py-3.5 border-b border-lt-border">
              <h3 className="text-[13px] font-semibold">Live Risk Map</h3>
              <span className="lt-label ml-auto">USGS · NOAA · News RSS</span>
            </div>
            <MapCard lat={geo.lat} lng={geo.lng} pings={riskPings} onPinTap={() => {}} />
            <div className="flex gap-4 px-4 py-2.5 border-t border-lt-border bg-lt-panel2 font-mono text-[11px] text-lt-dim">
              <span><span className="inline-block w-2 h-2 rounded-full bg-lt-danger mr-1.5" />High</span>
              <span><span className="inline-block w-2 h-2 rounded-full bg-lt-amber mr-1.5" />Medium</span>
              <span><span className="inline-block w-2 h-2 rounded-full bg-lt-dim mr-1.5" />Info</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <RiskGauge
              score={brief?.risk_score ?? 0}
              label={brief?.risk_label}
              factors={brief?.risk_factors}
            />
            <SafetyBriefCard loading={briefLoading} brief={brief} />
          </div>

          <IntelligenceSection />

          <RiskFeed pings={riskPings} />

          <div className="xl:hidden pb-4">
            <AlertButton lat={geo.lat} lng={geo.lng} accuracy={geo.accuracy} />
          </div>
        </div>
      </section>

      <DashboardRightbar geo={geo} contacts={contacts} brief={brief} />
    </div>
  );
}
