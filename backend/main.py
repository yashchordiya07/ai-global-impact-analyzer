from fastapi import FastAPI
from pydantic import BaseModel
import requests
import json

app = FastAPI()

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL = "llama3:instruct"


# =========================
# Request Schema
# =========================
class AnalyzeRequest(BaseModel):
    event: str
    business: str


# =========================
# JSON SAFE PARSER
# =========================
def safe_parse(text):
    try:
        return json.loads(text)
    except Exception as e:
        print("❌ PARSE ERROR:", e)
        print("RAW:", text)
        return None


# =========================
# OLLAMA CALL
# =========================
def call_ollama(prompt):
    try:
        res = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL,
                "prompt": prompt,
                "stream": False
            },
            timeout=180
        )

        data = res.json()
        output = data.get("response", "")

        print("\n🔥 OLLAMA RAW OUTPUT:\n", output)

        return safe_parse(output)

    except Exception as e:
        print("🚨 OLLAMA ERROR:", e)
        return None


# =========================
# MAIN ENDPOINT
# =========================
@app.post("/api/analyze")
def analyze(data: AnalyzeRequest):

    prompt = f"""
Return ONLY JSON.

{{
  "summary": "",
  "context_insight": "",
  "risk_factors": [{{"factor":"","weight":1}}],
  "headwinds": [{{"factor":"","weight":1}}],
  "opportunities": [{{"opportunity":"","weight":1}}],
  "actions": [{{"action":"","priority":1,"description":""}}],
  "sector_impact": [{{"sector":"","impact":"positive|negative","reason":""}}],
  "resilience_score": 1,
  "resilience_rationale": "",
  "confidence_score": 0
}}

Rules:
- No explanation
- Strict JSON only
- Keep concise
- 2-4 points per section

Event: {data.event}
Business: {data.business}
"""

    result = call_ollama(prompt)

    # =========================
    # FALLBACK (production-safe)
    # =========================
    if not result:
        return {
            "summary": "Analysis failed",
            "context_insight": "",
            "risk_factors": [],
            "headwinds": [],
            "opportunities": [],
            "actions": [],
            "sector_impact": [],
            "resilience_score": 5,
            "resilience_rationale": "Fallback due to parsing/API issue",
            "confidence_score": 0
        }

    return result