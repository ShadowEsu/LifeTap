"""Unified risk scoring — distance-aware, recency-weighted, calibrated low baseline."""

from __future__ import annotations

import math
from datetime import datetime, timezone
from typing import Any

SEV_WEIGHT = {"low": 1.5, "medium": 4, "high": 8}
BASELINE = 6


def haversine_m(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    r = 6371000
    d_lat = math.radians(lat2 - lat1)
    d_lon = math.radians(lon2 - lon1)
    a = (
        math.sin(d_lat / 2) ** 2
        + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(d_lon / 2) ** 2
    )
    return r * 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))


def _event_age_hours(event: dict[str, Any]) -> float:
    raw = event.get("published_at") or event.get("timestamp")
    if not raw:
        return 0
    try:
        ts = datetime.fromisoformat(str(raw).replace("Z", "+00:00"))
        if ts.tzinfo is None:
            ts = ts.replace(tzinfo=timezone.utc)
        return max(0, (datetime.now(timezone.utc) - ts).total_seconds() / 3600)
    except Exception:
        return 0


def compute_risk_score(
    lat: float,
    lng: float,
    events: list[dict[str, Any]],
    *,
    radius_m: float = 2000,
    hour: int | None = None,
    home_lat: float | None = None,
    home_lng: float | None = None,
) -> dict[str, Any]:
    """Return score 0–100 with explainable factors."""
    hour = hour if hour is not None else datetime.now().hour
    nearby = [
        e
        for e in events
        if haversine_m(lat, lng, float(e.get("lat", lat)), float(e.get("lon", lng))) <= radius_m
    ]

    event_score = 0.0
    factors: list[dict[str, str]] = []

    for e in nearby:
        age_h = _event_age_hours(e)
        if age_h > 72:
            continue
        recency = max(0.15, 1 - age_h / 72)
        sev = str(e.get("severity", "low"))
        weight = SEV_WEIGHT.get(sev, 1.5)
        event_score += weight * recency

    if nearby:
        factors.append(
            {
                "key": "incident density",
                "value": "elevated" if event_score > 12 else "moderate" if event_score > 5 else "low",
            }
        )
    else:
        factors.append({"key": "incident density", "value": "low"})

    time_score = 0
    if hour >= 22 or hour < 5:
        time_score = 8
        factors.append({"key": "time of day", "value": "late night"})
    elif hour >= 20 or hour < 7:
        time_score = 4
        factors.append({"key": "time of day", "value": "evening"})
    else:
        factors.append({"key": "time of day", "value": f"{hour:02d}:00"})

    away_score = 0
    if home_lat is not None and home_lng is not None:
        dist = haversine_m(lat, lng, home_lat, home_lng)
        if dist > 3000:
            away_score = 6
            factors.append({"key": "distance from home", "value": f"{dist / 1000:.1f} km"})
        elif dist > 1500:
            away_score = 3
            factors.append({"key": "distance from home", "value": f"{dist / 1000:.1f} km"})
        else:
            factors.append({"key": "distance from home", "value": f"{dist / 1000:.1f} km"})

    weather = next((e for e in nearby if e.get("category") == "weather"), None)
    if weather:
        factors.append({"key": "weather", "value": weather.get("title", "alert active")[:40]})
    else:
        factors.append({"key": "weather", "value": "clear · monitored"})

    raw = BASELINE + event_score * 1.8 + time_score + away_score
    score = min(100, max(0, round(raw)))

    if score < 25:
        label = "low risk"
    elif score < 45:
        label = "moderate"
    elif score < 65:
        label = "elevated"
    else:
        label = "high"

    return {
        "score": score,
        "label": label,
        "factors": factors,
        "nearby_count": len(nearby),
        "event_contribution": round(event_score, 1),
    }
