/**
 * api.js
 * Single source of truth for all backend communication.
 * The Vite dev-server proxies /api → http://localhost:8000,
 * so the baseURL works both in dev and when built for production
 * (assuming the same origin hosts both).
 */
import axios from "axios";

const client = axios.create({
  baseURL: "/",          // proxied via vite.config.js → http://localhost:8000
  timeout: 180_000,      // Ollama can be slow; 3 min is generous but safe
  headers: { "Content-Type": "application/json" },
});

/**
 * POST /api/analyze
 * @param {{ event: string, business: string }} payload
 * @returns {Promise<AnalysisResult>}
 *
 * @typedef {Object} RiskFactor
 * @property {string} title
 * @property {string} description
 * @property {string} timeframe  "short-term" | "medium-term" | "long-term"
 *
 * @typedef {Object} HeadwindOrOpportunity
 * @property {string} title
 * @property {string} description
 *
 * @typedef {Object} Action
 * @property {number} number
 * @property {string} title
 * @property {string} description
 *
 * @typedef {Object} Sector
 * @property {string} name
 * @property {string} status   "RISK" | "OPP" | "NEU"
 * @property {number} intensity  0–100
 * @property {string} note
 *
 * @typedef {Object} AnalysisResult
 * @property {string} summary
 * @property {string} context_insight
 * @property {RiskFactor[]} risk_factors
 * @property {HeadwindOrOpportunity[]} headwinds
 * @property {HeadwindOrOpportunity[]} opportunities
 * @property {Action[]} actions
 * @property {number} resilience_score
 * @property {string} resilience_rationale
 * @property {Sector[]} sectors
 */
export async function analyzeEvent(payload) {
  const { data } = await client.post("/api/analyze", payload);
  return data;
}
