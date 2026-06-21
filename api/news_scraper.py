"""Local news RSS — recent incidents, hazards, and safety headlines."""

from __future__ import annotations

import re
from datetime import datetime, timezone
from typing import Any
from urllib.parse import quote_plus

import feedparser
import httpx

from api.scraper import normalize_event

CATEGORY_KEYWORDS: list[tuple[str, list[str]]] = [
    ("violence", ["assault", "shooting", "stabbing", "battery", "robbery", "homicide"]),
    ("theft", ["theft", "burglary", "break-in", "stolen", "robbery"]),
    ("fire", ["fire", "wildfire", "smoke", "arson"]),
    ("traffic", ["crash", "collision", "accident", "traffic", "closure"]),
    ("weather", ["flood", "storm", "heat", "wind", "fog", "advisory"]),
    ("earthquake", ["earthquake", "tremor", "seismic"]),
    ("public_health", ["outbreak", "health", "hazmat", "gas leak"]),
    ("missing_person", ["missing", "amber alert", "search"]),
]


def _guess_category(title: str, summary: str) -> str:
    text = f"{title} {summary}".lower()
    for category, words in CATEGORY_KEYWORDS:
        if any(w in text for w in words):
            return category
    return "news"


def _guess_severity(category: str, title: str) -> str:
    text = title.lower()
    if category in ("violence", "fire", "earthquake") or any(
        w in text for w in ("fatal", "critical", "armed", "active shooter")
    ):
        return "high"
    if category in ("theft", "traffic", "weather", "public_health"):
        return "medium"
    return "low"


def _parse_published(entry: dict) -> datetime | None:
    for key in ("published_parsed", "updated_parsed"):
        parsed = entry.get(key)
        if parsed:
            try:
                return datetime(*parsed[:6], tzinfo=timezone.utc)
            except Exception:
                pass
    return None


async def fetch_news_rss(lat: float, lng: float, city: str = "Berkeley") -> list[dict[str, Any]]:
    """Google News RSS for local safety headlines."""
    queries = [
        f"{city} California crime OR assault OR fire OR emergency",
        "East Bay California safety OR accident OR police",
        f"{city} earthquake OR weather alert",
    ]
    events: list[dict[str, Any]] = []
    seen: set[str] = set()

    async with httpx.AsyncClient(timeout=12, follow_redirects=True) as client:
        for q in queries:
            url = f"https://news.google.com/rss/search?q={quote_plus(q)}&hl=en-US&gl=US&ceid=US:en"
            try:
                res = await client.get(url, headers={"User-Agent": "LifeTap/2.0"})
                if res.status_code != 200:
                    continue
                feed = feedparser.parse(res.text)
            except Exception:
                continue

            for entry in feed.entries[:6]:
                title = (entry.get("title") or "").strip()
                if not title or title in seen:
                    continue
                seen.add(title)
                summary = re.sub(r"<[^>]+>", "", entry.get("summary", ""))[:300]
                category = _guess_category(title, summary)
                severity = _guess_severity(category, title)
                link = entry.get("link", "https://news.google.com")
                published = _parse_published(entry)
                events.append(
                    normalize_event(
                        title=title[:180],
                        summary=summary,
                        category=category,
                        lat=lat + (len(seen) % 5) * 0.001,
                        lon=lng + (len(seen) % 3) * 0.001,
                        severity=severity,
                        source_url=link,
                        published_at=published,
                    )
                )

    return events[:15]
