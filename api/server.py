"""
LifeTap API — emergency SMS + AI safety summaries (OpenAI + The Token Company).

Run: uvicorn api.server:app --reload --port 8000
"""

import os
from datetime import datetime
from typing import Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from twilio.rest import Client

load_dotenv()

from api.ai_summary import (
    GEMINI_MODEL,
    OPENAI_MODEL,
    ai_configured,
    ai_provider,
    assess_risk_with_ai,
    generate_safety_summary,
)
from api.arize_tracing import setup_arize_tracing, tracing_active
from api.risk_engine import compute_risk_score
from api.scraper import scrape_near

app = FastAPI(title="LifeTap API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

TWILIO_SID = os.environ.get("TWILIO_ACCOUNT_SID", "")
TWILIO_TOKEN = os.environ.get("TWILIO_AUTH_TOKEN", "")
TWILIO_FROM = os.environ.get("TWILIO_PHONE_NUMBER", "")
FALLBACK_CONTACTS = [
    n.strip() for n in os.environ.get("EMERGENCY_CONTACTS", "").split(",") if n.strip()
]
SUPABASE_URL = os.environ.get("SUPABASE_URL", "")
SUPABASE_SERVICE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")


class EmergencyBody(BaseModel):
    latitude: float
    longitude: float
    source: str = "app"


class SafetySummaryBody(BaseModel):
    label: str
    crime_score: int = Field(ge=0, le=100)
    crime_label: str = ""
    disasters: list[dict] = Field(default_factory=list)
    news: list[dict] = Field(default_factory=list)
    panic_probability: int = Field(default=0, ge=0, le=100)


def _build_sms(lat: float, lng: float, source: str) -> str:
    maps = f"https://www.google.com/maps?q={lat},{lng}"
    return (
        "LifeTap EMERGENCY ALERT\n\n"
        f"Source: {source}\n"
        f"Location: {lat:.6f}, {lng:.6f}\n"
        f"Time: {datetime.now():%Y-%m-%d %H:%M:%S}\n\n"
        f"Google Maps: {maps}\n\n"
        "Please respond immediately!"
    )


def _contacts_from_supabase(user_id: str) -> list[str]:
    if not SUPABASE_URL or not SUPABASE_SERVICE_KEY:
        return []
    try:
        from supabase import create_client

        sb = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)
        rows = sb.table("emergency_contacts").select("phone").eq("user_id", user_id).execute()
        return [r["phone"] for r in (rows.data or [])]
    except Exception:
        return []


def _user_id_from_jwt(authorization: Optional[str]) -> Optional[str]:
    if not authorization or not authorization.startswith("Bearer "):
        return None
    token = authorization.removeprefix("Bearer ")
    if not SUPABASE_URL or not SUPABASE_SERVICE_KEY:
        return None
    try:
        from supabase import create_client

        sb = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)
        user = sb.auth.get_user(token)
        return user.user.id if user and user.user else None
    except Exception:
        return None


@app.on_event("startup")
def on_startup() -> None:
    setup_arize_tracing()


@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "LifeTap API",
        "ai_summary": ai_configured(),
        "ai_provider": ai_provider(),
        "ai_model": GEMINI_MODEL if ai_provider() == "gemini" else OPENAI_MODEL if ai_provider() == "openai" else None,
        "compression": "the-token-company" if ai_provider() == "openai" else None,
        "arize_phoenix": tracing_active(),
    }


@app.post("/api/safety-summary")
def safety_summary(body: SafetySummaryBody):
    """AI 'What to expect' text — OpenAI with TTC prompt compression."""
    summary = generate_safety_summary(
        label=body.label,
        crime_score=body.crime_score,
        crime_label=body.crime_label,
        disasters=body.disasters,
        news=body.news,
        panic_probability=body.panic_probability,
    )
    if not summary:
        raise HTTPException(
            503,
            "AI not configured — set GEMINI_API_KEY or OPENAI_API_KEY + TTC_API_KEY in .env",
        )
    return {"summary": summary, "ai": True, "compression": "the-token-company"}


@app.post("/api/emergency")
def emergency(body: EmergencyBody, authorization: Optional[str] = Header(None)):
    if not TWILIO_SID or not TWILIO_TOKEN or not TWILIO_FROM:
        raise HTTPException(500, "Twilio not configured in .env")

    user_id = _user_id_from_jwt(authorization)
    phones = _contacts_from_supabase(user_id) if user_id else []
    if not phones:
        phones = FALLBACK_CONTACTS
    if not phones:
        raise HTTPException(400, "No emergency contacts configured")

    client = Client(TWILIO_SID, TWILIO_TOKEN)
    message_body = _build_sms(body.latitude, body.longitude, body.source)
    sent = 0

    for phone in phones:
        try:
            client.messages.create(body=message_body, from_=TWILIO_FROM, to=phone)
            sent += 1
        except Exception as exc:
            raise HTTPException(502, f"Twilio error for {phone}: {exc}") from exc

    if user_id and SUPABASE_URL and SUPABASE_SERVICE_KEY:
        try:
            from supabase import create_client

            sb = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)
            sb.table("alert_logs").insert(
                {
                    "user_id": user_id,
                    "source": body.source,
                    "latitude": body.latitude,
                    "longitude": body.longitude,
                    "message": message_body,
                }
            ).execute()
        except Exception:
            pass

    return {"success": True, "contacts_notified": sent}


def _baseline_risk_score(events: list[dict], lat: float, lng: float, hour: int | None = None) -> dict:
    return compute_risk_score(lat, lng, events, hour=hour)


async def _get_risk_events(lat: float, lng: float, label: str = "Berkeley") -> list[dict]:
    city = label.split(",")[0] if label else "Berkeley"
    events = await scrape_near(lat, lng, city=city)
    if len(events) < 2 and 37.8 < lat < 37.9 and -122.3 < lng < -122.2:
        events.extend(
            [
                {
                    "title": "Vehicle break-in cluster reported",
                    "summary": "Telegraph Ave parking structures",
                    "category": "theft",
                    "lat": lat + 0.003,
                    "lon": lng + 0.002,
                    "severity": "medium",
                    "source_url": "https://data.cityofberkeley.info",
                    "published_at": datetime.now().isoformat(),
                },
            ]
        )
    return events[:25]


@app.get("/api/risk-events")
async def risk_events(lat: float, lng: float, radius_m: float = 2000, label: str = "Berkeley"):
    """Risk events near a point — USGS, NOAA, news RSS, plus local fallbacks."""
    events = await _get_risk_events(lat, lng, label=label)
    return {"events": events, "count": len(events)}


@app.get("/api/risk-assessment")
async def risk_assessment(lat: float, lng: float, label: str = "Current location"):
    """AI-enhanced risk assessment from scraped incidents + news."""
    events = await _get_risk_events(lat, lng, label=label)
    baseline = compute_risk_score(lat, lng, events)
    news = [e for e in events if e.get("category") in ("news", "theft", "violence", "fire", "traffic")]
    ai = assess_risk_with_ai(label, events, news, baseline["score"])

    result = {
        "risk_score": ai["score"] if ai else baseline["score"],
        "risk_label": ai["label"] if ai else baseline["label"],
        "factors": baseline["factors"],
        "nearby_count": baseline["nearby_count"],
        "ai_enhanced": bool(ai),
        "ai_summary": ai.get("summary") if ai else None,
        "top_concerns": ai.get("top_concerns", []) if ai else [],
        "event_count": len(events),
        "sources": ["USGS", "NOAA", "Google News RSS"],
    }
    return result


@app.get("/api/brief")
async def safety_brief(lat: float, lng: float, label: str = "Current location"):
    """Safety brief for map card — headlines, weather, AI summary, risk score."""
    events = await _get_risk_events(lat, lng, label=label)
    headlines = [e["title"] for e in events[:3]]
    if not headlines:
        headlines = ["No incidents within 2km in the last 24h", "Standard urban precautions apply"]

    weather_hazard = next(
        (e["title"] for e in events if e.get("category") == "weather"),
        "No severe weather alerts",
    )
    disasters = [
        {"title": e["title"], "severity": e.get("severity", "low")}
        for e in events
        if e.get("category") in ("earthquake", "weather")
    ]
    news = [{"title": e["title"], "source": e.get("category", "news")} for e in events[:8]]
    baseline = compute_risk_score(lat, lng, events)
    risk_score = baseline["score"]
    crime_score = risk_score

    ai_risk = assess_risk_with_ai(label, events, news, risk_score)
    if ai_risk:
        risk_score = ai_risk["score"]

    ai_summary = generate_safety_summary(
        label=label,
        crime_score=crime_score,
        crime_label=baseline["label"],
        disasters=disasters,
        news=news,
        panic_probability=risk_score,
    ) or (ai_risk.get("summary") if ai_risk else None) or f"Conditions near {label}. {baseline['nearby_count']} signal(s) within 2km. Stay aware."

    return {
        "headlines": headlines,
        "weather_hazard": weather_hazard,
        "ai_summary": ai_summary,
        "risk_score": risk_score,
        "risk_label": ai_risk["label"] if ai_risk else baseline["label"],
        "risk_factors": baseline["factors"],
        "top_concerns": ai_risk.get("top_concerns", []) if ai_risk else [],
        "crime_score": crime_score,
        "cached": False,
        "ai_enhanced": bool(ai_risk),
        "ai_provider": ai_provider(),
        "arize": tracing_active(),
    }
