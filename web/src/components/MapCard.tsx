import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, CircleMarker, Popup, useMap } from "react-leaflet";
import { GoogleMap, MarkerF, CircleF, useJsApiLoader } from "@react-google-maps/api";
import L from "leaflet";
import type { RiskPing } from "../db";

const GOOGLE_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? "";
const MAP_HEIGHT = 320;

const userIcon = L.divIcon({
  className: "user-pin",
  html: `<div class="pulse-pin"></div>`,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

const SEV = { low: "#737373", medium: "#ffb547", high: "#ff4757" };
const GSEV: Record<string, string> = { low: "#737373", medium: "#ffb547", high: "#ff4757" };

function LeafletResize() {
  const map = useMap();
  useEffect(() => {
    const el = map.getContainer().parentElement;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      map.invalidateSize();
    });
    ro.observe(el);
    const t = setTimeout(() => map.invalidateSize(), 100);
    return () => {
      ro.disconnect();
      clearTimeout(t);
    };
  }, [map]);
  return null;
}

function MapFly({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], map.getZoom(), { animate: true });
  }, [lat, lng, map]);
  return null;
}

function LeafletMap({ lat, lng, pings, onPinTap }: Props) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) {
    return <div className="w-full bg-lt-panel2 animate-pulse" style={{ height: MAP_HEIGHT }} />;
  }

  return (
    <MapContainer
      center={[lat, lng]}
      zoom={14}
      style={{ height: MAP_HEIGHT, width: "100%" }}
      zoomControl
      attributionControl={false}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <LeafletResize />
      <MapFly lat={lat} lng={lng} />
      <Marker position={[lat, lng]} icon={userIcon} />
      {pings.map((p) => (
        <CircleMarker
          key={p.id}
          center={[p.lat, p.lon]}
          radius={7}
          pathOptions={{
            color: SEV[p.severity],
            fillColor: SEV[p.severity],
            fillOpacity: 0.9,
            weight: 2,
          }}
          eventHandlers={{ click: () => onPinTap(p) }}
        >
          <Popup>{p.title}</Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}

function GoogleMapView({ lat, lng, pings, onPinTap }: Props) {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: GOOGLE_KEY,
    id: "lifetap-google-map",
  });

  if (loadError) {
    return (
      <div className="flex items-center justify-center text-sm text-lt-dim bg-lt-panel2" style={{ height: MAP_HEIGHT }}>
        Google Maps failed to load — check your API key
      </div>
    );
  }
  if (!isLoaded) {
    return <div className="w-full bg-lt-panel2 animate-pulse" style={{ height: MAP_HEIGHT }} />;
  }

  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: MAP_HEIGHT }}
      center={{ lat, lng }}
      zoom={14}
      options={{ disableDefaultUI: false, zoomControl: true, mapTypeControl: false, streetViewControl: false }}
    >
      <MarkerF
        position={{ lat, lng }}
        icon={{
          path: google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: "#00d68f",
          fillOpacity: 1,
          strokeColor: "#ffffff",
          strokeWeight: 2,
        }}
      />
      {pings.map((p) => (
        <CircleF
          key={p.id}
          center={{ lat: p.lat, lng: p.lon }}
          radius={80}
          options={{
            fillColor: GSEV[p.severity],
            fillOpacity: 0.35,
            strokeColor: GSEV[p.severity],
            strokeWeight: 2,
            clickable: true,
          }}
          onClick={() => onPinTap(p)}
        />
      ))}
    </GoogleMap>
  );
}

type Props = { lat: number; lng: number; pings: RiskPing[]; onPinTap: (p: RiskPing) => void };

export function MapCard({ lat, lng, pings, onPinTap }: Props) {
  return (
    <div className="relative w-full" style={{ height: MAP_HEIGHT }}>
      {GOOGLE_KEY ? (
        <GoogleMapView lat={lat} lng={lng} pings={pings} onPinTap={onPinTap} />
      ) : (
        <>
          <LeafletMap lat={lat} lng={lng} pings={pings} onPinTap={onPinTap} />
          <p className="absolute bottom-2 left-2 right-2 text-center font-mono text-[10px] text-lt-faint bg-white/90 rounded px-2 py-1 border border-lt-border">
            Add VITE_GOOGLE_MAPS_API_KEY in .env for Google Maps
          </p>
        </>
      )}
    </div>
  );
}
