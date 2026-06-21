"""Scrape USGS earthquakes and NOAA weather alerts near a point."""

from __future__ import annotations

import os
from datetime import datetime, timezone
from typing import Any

import httpx

USGS_URL = "https://earthquake.usgs.gov/fdsnws/event/1/query"
NOAA_URL = "https://api.weather.gov/alerts/active"


def normalize_event(
    title: str,
    summary: str,
    category: str,
    lat: float,
    lon: float,
    severity: str,
    source_url: str,
    published_at: datetime | None = None,
) -> dict[str, Any]:
    return {
        "title": title,
        "summary": summary,
        "category": category,
        "lat": lat,
        "lon": lon,
        "severity": severity,
        "source_url": source_url,
        "published_at": (published_at or datetime.now(timezone.utc)).isoformat(),
    }


async def fetch_usgs_events(lat: float, lon: float, radius_km: float = 80) -> list[dict[str, Any]]:
    params = {
        "format": "geojson",
        "latitude": lat,
        "longitude": lon,
        "maxradiuskm": radius_km,
        "minmagnitude": 2.5,
        "limit": 10,
        "orderby": "time",
    }
    async with httpx.AsyncClient(timeout=15) as client:
        res = await client.get(USGS_URL, params=params)
        res.raise_for_status()
        data = res.json()

    events = []
    for f in data.get("features", []):
        props = f.get("properties", {})
        coords = f.get("geometry", {}).get("coordinates", [lon, lat, 0])
        mag = props.get("mag") or 0
        events.append(
            normalize_event(
                title=f"M{mag:.1f} earthquake — {props.get('place', 'Unknown')}",
                summary=props.get("title", ""),
                category="earthquake",
                lat=coords[1],
                lon=coords[0],
                severity="high" if mag >= 4 else "medium" if mag >= 3 else "low",
                source_url="https://earthquake.usgs.gov",
                published_at=datetime.fromtimestamp(props.get("time", 0) / 1000, tz=timezone.utc)
                if props.get("time")
                else None,
            )
        )
    return events


async def fetch_noaa_alerts(lat: float, lon: float) -> list[dict[str, Any]]:
    """Fetch NOAA alerts for California area (demo: state-level filter)."""
    async with httpx.AsyncClient(timeout=15) as client:
        res = await client.get(NOAA_URL, params={"area": "CA"}, headers={"User-Agent": "LifeTap/1.0"})
        if res.status_code != 200:
            return []
        data = res.json()

    events = []
    for feature in data.get("features", [])[:5]:
        props = feature.get("properties", {})
        events.append(
            normalize_event(
                title=props.get("event", "Weather alert"),
                summary=props.get("headline", props.get("description", "")[:200]),
                category="weather",
                lat=lat,
                lon=lon,
                severity="high" if props.get("severity") in ("Extreme", "Severe") else "medium",
                source_url="https://weather.gov",
                published_at=datetime.fromisoformat(props["sent"].replace("Z", "+00:00"))
                if props.get("sent")
                else None,
            )
        )
    return events


async def scrape_near(lat: float, lon: float, city: str = "Berkeley") -> list[dict[str, Any]]:
    from api.news_scraper import fetch_news_rss

    usgs = await fetch_usgs_events(lat, lon)
    noaa = await fetch_noaa_alerts(lat, lon)
    news = await fetch_news_rss(lat, lon, city=city.split(",")[0] if city else "Berkeley")
    merged = usgs + noaa + news
    # dedupe by title
    seen: set[str] = set()
    out: list[dict[str, Any]] = []
    for e in merged:
        t = e.get("title", "")
        if t in seen:
            continue
        seen.add(t)
        out.append(e)
    return out
