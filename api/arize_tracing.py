"""
Arize Phoenix tracing for LifeTap AI safety summaries.

Traces every OpenAI call (including TTC-compressed prompts) in Phoenix UI.

Local demo:
  phoenix serve
  PHOENIX_COLLECTOR_ENDPOINT=http://127.0.0.1:6006/v1/traces

Arize Cloud:
  PHOENIX_API_KEY=your_key
  PHOENIX_COLLECTOR_ENDPOINT=https://app.phoenix.arize.com/s/your-space/v1/traces
"""

import os

_initialized = False


def setup_arize_tracing() -> bool:
    """Register OpenTelemetry tracer + instrument OpenAI. Safe to call once at startup."""
    global _initialized
    if _initialized:
        return True

    project = os.environ.get("PHOENIX_PROJECT_NAME", "lifetap")
    api_key = os.environ.get("PHOENIX_API_KEY", "")
    endpoint = os.environ.get("PHOENIX_COLLECTOR_ENDPOINT", "")

    # Skip silently if observability not configured
    if not endpoint and not api_key:
        return False

    try:
        from openinference.instrumentation.openai import OpenAIInstrumentor
        from phoenix.otel import register

        kwargs: dict = {"project_name": project, "auto_instrument": False, "verbose": True}
        if api_key:
            kwargs["api_key"] = api_key
        if endpoint:
            kwargs["endpoint"] = endpoint

        register(**kwargs)
        OpenAIInstrumentor().instrument()
        _initialized = True
        print(f"Arize Phoenix tracing on — project: {project}")
        return True
    except Exception as exc:
        print(f"Arize Phoenix tracing skipped: {exc}")
        return False


def tracing_active() -> bool:
    return _initialized
