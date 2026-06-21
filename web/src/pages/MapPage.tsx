import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import type { SafetyBrief } from "../lib/safety";
import { fetchSafetyBrief, geocodeSearch } from "../lib/safety";
import { logAlert } from "../lib/alerts";
import { sendEmergency } from "../lib/contacts";
import { MapCenter } from "../components/MapCenter";
import { RecentHistory } from "../components/RecentHistory";
import "./MapPage.css";

const DEFAULT = { lat: 37.8719, lng: -122.2585 };

const pinIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function riskColor(score: number) {
  if (score < 25) return "var(--green)";
  if (score < 50) return "var(--blue)";
  if (score < 75) return "var(--warn)";
  return "var(--red)";
}

export function MapPage() {
  const [pos, setPos] = useState(DEFAULT);
  const [dest, setDest] = useState<{ lat: number; lng: number } | null>(null);
  const [query, setQuery] = useState("");
  const [brief, setBrief] = useState<SafetyBrief | null>(null);
  const [destBrief, setDestBrief] = useState<SafetyBrief | null>(null);
  const [loading, setLoading] = useState(true);
  const [holding, setHolding] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const [holdPct, setHoldPct] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const holdTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const loadBrief = async (lat: number, lng: number, label: string) => {
    setBrief(await fetchSafetyBrief(lat, lng, label));
  };

  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(
      async (p) => {
        const lat = p.coords.latitude;
        const lng = p.coords.longitude;
        setPos({ lat, lng });
        await loadBrief(lat, lng, "Current location");
        setLoading(false);
      },
      async () => {
        await loadBrief(DEFAULT.lat, DEFAULT.lng, "Berkeley, CA");
        setLoading(false);
      }
    );
  }, []);

  const onSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    const r = await geocodeSearch(query.trim());
    if (!r) return;
    setDest({ lat: r.lat, lng: r.lng });
    setPos({ lat: r.lat, lng: r.lng });
    setDestBrief(await fetchSafetyBrief(r.lat, r.lng, r.label));
  };

  const startHold = () => {
    if (cooldown) return;
    setHolding(true);
    setHoldPct(0);
    const start = Date.now();
    holdTimer.current = setInterval(() => {
      const pct = Math.min(100, ((Date.now() - start) / 1500) * 100);
      setHoldPct(pct);
      if (pct >= 100) {
        clearInterval(holdTimer.current!);
        triggerAlert();
      }
    }, 50);
  };

  const cancelHold = () => {
    if (holdTimer.current) clearInterval(holdTimer.current);
    setHolding(false);
    setHoldPct(0);
  };

  const triggerAlert = async () => {
    setHolding(false);
    setHoldPct(0);
    setCooldown(true);
    setTimeout(() => setCooldown(false), 30000);

    const result = await sendEmergency(pos.lat, pos.lng);
    logAlert({
      source: "app",
      latitude: pos.lat,
      longitude: pos.lng,
      contactsNotified: result.count,
    });
    setToast(
      "demo" in result && result.demo
        ? "Alert logged locally (connect API for SMS)"
        : `Alert sent · ${result.count} contact(s) notified`
    );
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <div className="map-page">
      {toast && <div className="toast fade-in">{toast}</div>}

      <div className="map-toolbar fade-in">
        <form className="search-bar" onSubmit={onSearch}>
          <span className="search-icon">🔍</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destination for safety brief…"
          />
          <button type="submit">Go</button>
        </form>
      </div>

      <div className="map-layout">
        <div className="map-frame">
          <MapContainer center={[pos.lat, pos.lng]} zoom={13} className="leaflet-map">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapCenter lat={pos.lat} lng={pos.lng} />
            <Marker position={[pos.lat, pos.lng]} icon={pinIcon} />
            {dest && <Marker position={[dest.lat, dest.lng]} />}
          </MapContainer>
        </div>

        <aside className="map-panel fade-in">
          <div className="panel-section">
            <h2>Safety brief</h2>
            {loading ? (
              <p className="muted">Loading intel…</p>
            ) : brief ? (
              <BriefCard brief={brief} title="Current area" />
            ) : null}
          </div>

          {destBrief && (
            <div className="panel-section">
              <BriefCard brief={destBrief} title="Destination" />
            </div>
          )}

          <div className="panel-section">
            <RecentHistory />
          </div>

          <div className="panel-section panic-section">
            <h2>Emergency</h2>
            <p className="muted small">Hold 1.5s to alert all contacts with your GPS location.</p>
            <button
              type="button"
              className={`panic-btn ${cooldown ? "cooldown" : ""}`}
              onMouseDown={startHold}
              onMouseUp={cancelHold}
              onMouseLeave={cancelHold}
              onTouchStart={startHold}
              onTouchEnd={cancelHold}
              disabled={cooldown}
            >
              <span className="panic-fill" style={{ width: `${holdPct}%` }} />
              <span className="panic-label">
                {cooldown ? "Standby (30s)" : holding ? "Keep holding…" : "LifeTap Alert"}
              </span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

function BriefCard({ brief, title }: { brief: SafetyBrief; title: string }) {
  return (
    <div className="brief-card">
      <div className="brief-head">
        <span className="brief-tag">{title}</span>
        {brief.isDemo && <span className="demo-tag">Demo data</span>}
      </div>
      <p className="brief-location">{brief.label}</p>

      <div className="risk-row">
        <div className="risk-meter">
          <div
            className="risk-fill"
            style={{ width: `${brief.panicProbability}%`, background: riskColor(brief.panicProbability) }}
          />
        </div>
        <span className="risk-label">{brief.riskLabel}</span>
      </div>

      <ul className="brief-list">
        <li><strong>Crime</strong> {brief.crimeScore}/100 — {brief.crimeLabel}</li>
        <li>
          <strong>Hazards</strong>{" "}
          {brief.disasters.length ? brief.disasters.map((d) => d.title).join("; ") : "Clear within 50 mi"}
        </li>
        {brief.news.slice(0, 2).map((n, i) => (
          <li key={i}><strong>{n.source}</strong> {n.title}</li>
        ))}
      </ul>

      <div className="summary-box">
        <span className="summary-label">What to expect</span>
        <p>{brief.summary}</p>
      </div>
    </div>
  );
}
