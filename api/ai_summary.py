"""AI safety summaries — Gemini (preferred) or OpenAI + The Token Company."""

from __future__ import annotations

import json
import os
import re
from typing import Any, Optional

import httpx

GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "")
GEMINI_MODEL = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash-lite")
OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY", "")
TTC_API_KEY = os.environ.get("TTC_API_KEY", "")
OPENAI_MODEL = os.environ.get("OPENAI_MODEL", "gpt-4o-mini")

GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"


def ai_provider() -> str | None:
    if GEMINI_API_KEY:
        return "gemini"
    if OPENAI_API_KEY and TTC_API_KEY:
        return "openai"
    return None


def ai_configured() -> bool:
    return ai_provider() is not None


def _gemini_generate(prompt: str, *, max_tokens: int = 256, temperature: float = 0.5) -> str | None:
    if not GEMINI_API_KEY:
        return None
    url = GEMINI_URL.format(model=GEMINI_MODEL)
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "temperature": temperature,
            "maxOutputTokens": max_tokens,
        },
    }
    try:
        with httpx.Client(timeout=45) as client:
            res = client.post(url, params={"key": GEMINI_API_KEY}, json=payload)
            res.raise_for_status()
            data = res.json()
        candidates = data.get("candidates") or []
        if not candidates:
            return None
        parts = candidates[0].get("content", {}).get("parts") or []
        text = "".join(p.get("text", "") for p in parts).strip()
        return text or None
    except Exception as exc:
        import logging
        logging.getLogger("lifetap.ai").warning("Gemini request failed: %s", exc)
        return None


def _openai_generate(prompt: str, *, max_tokens: int = 256, temperature: float = 0.5) -> str | None:
    if not OPENAI_API_KEY or not TTC_API_KEY:
        return None
    try:
        from openai import OpenAI
        from thetokencompany.openai import with_compression

        client = with_compression(
            OpenAI(api_key=OPENAI_API_KEY),
            compression_api_key=TTC_API_KEY,
        )
        response = client.chat.completions.create(
            model=OPENAI_MODEL,
            messages=[{"role": "user", "content": prompt}],
            max_tokens=max_tokens,
            temperature=temperature,
        )
        return (response.choices[0].message.content or "").strip()
    except Exception:
        return None


def _llm_generate(prompt: str, *, max_tokens: int = 256, temperature: float = 0.5) -> str | None:
    if GEMINI_API_KEY:
        return _gemini_generate(prompt, max_tokens=max_tokens, temperature=temperature)
    return _openai_generate(prompt, max_tokens=max_tokens, temperature=temperature)


def generate_safety_summary(
    label: str,
    crime_score: int,
    crime_label: str,
    disasters: list[dict[str, Any]],
    news: list[dict[str, str]],
    panic_probability: int,
) -> Optional[str]:
    """Generate a 2–3 sentence safety briefing. Returns None if AI not configured."""
    if not ai_configured():
        return None

    disaster_text = (
        "; ".join(d.get("title", "") for d in disasters)
        if disasters
        else "No active natural hazard alerts within 50 mi"
    )
    news_text = (
        "; ".join(f"{n.get('source')}: {n.get('title')}" for n in news[:3])
        if news
        else "No recent headlines"
    )

    prompt = f"""You are LifeTap, a personal safety assistant. Write a calm, practical 2-3 sentence
"What to expect" briefing for someone traveling to or currently at this location.
Be specific but concise. No bullet points.

Location: {label}
Risk index: {crime_score}/100 — {crime_label}
Natural hazards: {disaster_text}
Recent news: {news_text}
Contextual alert score: {panic_probability}/100

Tone: reassuring, actionable, like a trusted lifeline app."""

    return _llm_generate(prompt, max_tokens=512, temperature=0.6)


def assess_risk_with_ai(
    label: str,
    events: list[dict[str, Any]],
    news: list[dict[str, Any]],
    baseline_score: int,
) -> dict[str, Any] | None:
    """AI-refined risk score from scraped incidents + news."""
    if not ai_configured():
        return None

    incident_lines = [
        f"- [{e.get('severity', 'low')}] {e.get('category', 'news')}: {e.get('title', '')}"
        for e in events[:12]
    ]
    news_lines = [f"- {n.get('title', '')}" for n in news[:8]]
    prompt = f"""You are LifeTap's risk assessment engine. Given real scraped data near a location,
estimate a personal safety risk score from 0-100 for someone currently there.

Location: {label}
Baseline algorithm score: {baseline_score}/100 (use as anchor, adjust ±15 based on evidence)

Nearby incidents:
{chr(10).join(incident_lines) or "- none"}

Recent news headlines:
{chr(10).join(news_lines) or "- none"}

Respond ONLY with JSON:
{{"score": <int 0-100>, "label": "<low risk|moderate|elevated|high>", "summary": "<one sentence>", "top_concerns": ["...", "..."]}}

Be conservative — most urban areas during daytime should score 15-35 unless clear threats nearby."""

    text = _llm_generate(prompt, max_tokens=512, temperature=0.3)
    if not text:
        return None

    try:
        match = re.search(r"\{[\s\S]*\}", text)
        if not match:
            return None
        data = json.loads(match.group())
        score = max(0, min(100, int(data.get("score", baseline_score))))
        return {
            "score": score,
            "label": str(data.get("label", "moderate")),
            "summary": str(data.get("summary", "")),
            "top_concerns": list(data.get("top_concerns", []))[:4],
            "ai_enhanced": True,
            "ai_provider": ai_provider(),
        }
    except Exception:
        return None
