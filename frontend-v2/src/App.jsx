/**
 * App.jsx
 * Root component. Owns the three UI states:
 *   "idle"    → show AnalyzeForm
 *   "loading" → show LoadingPanel
 *   "result"  → show Dashboard
 *   "error"   → show ErrorBanner (above form, retry keeps form visible)
 *
 * All backend communication goes through src/api.js.
 */
import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { analyzeEvent } from "./api.js";
import AnalyzeForm   from "./components/AnalyzeForm.jsx";
import LoadingPanel  from "./components/LoadingPanel.jsx";
import ErrorBanner   from "./components/ErrorBanner.jsx";
import Dashboard     from "./components/Dashboard.jsx";

/* ─── State machine ──────────────────────────────────────────── */
// "idle" | "loading" | "result" | "error"

export default function App() {
  const [phase,   setPhase]   = useState("idle");   // current UI state
  const [result,  setResult]  = useState(null);      // AnalysisResult | null
  const [error,   setError]   = useState(null);      // string | null
  const [payload, setPayload] = useState(null);      // last submitted payload (for retry)

  /* ── Submit handler ──────────────────────────────────────── */
  const handleSubmit = useCallback(async (formPayload) => {
    setPayload(formPayload);
    setPhase("loading");
    setError(null);
    setResult(null);

    try {
      const data = await analyzeEvent(formPayload);
      // Merge the payload into the response so Dashboard can show event/business
      setResult({ ...data, event: formPayload.event, business: formPayload.business });
      setPhase("result");
    } catch (err) {
      // Prefer the server's error detail if available, otherwise use the axios message
      const message =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.message ||
        "Unknown error";
      setError(message);
      setPhase("error");
    }
  }, []);

  /* ── Retry: re-submit the same payload ───────────────────── */
  const handleRetry = useCallback(() => {
    if (payload) handleSubmit(payload);
  }, [payload, handleSubmit]);

  /* ── Reset: back to blank form ───────────────────────────── */
  const handleReset = useCallback(() => {
    setPhase("idle");
    setResult(null);
    setError(null);
    setPayload(null);
  }, []);

  return (
    <div className="min-h-screen dot-grid flex flex-col">
      {/* ── Ambient glow ─────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-64 -left-32 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute top-1/2 -right-48 w-[500px] h-[500px] rounded-full bg-emerald-500/4 blur-[100px]" />
      </div>

      {/* ── Top bar ──────────────────────────────────────────── */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-[var(--border)]">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-accent flex items-center justify-center shadow-glow-accent">
            <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
              <circle cx="8" cy="8" r="6" stroke="white" strokeWidth="1.5" />
              <path d="M5 8h6M8 5v6" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-sm font-display font-semibold text-[var(--text-primary)] tracking-tight">
            Impact Analyser
          </span>
        </div>
        <span className="text-[11px] font-mono text-[var(--text-muted)]">
          Powered by Ollama · FastAPI
        </span>
      </header>

      {/* ── Main content ─────────────────────────────────────── */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-start px-4 py-12 sm:py-16">
        <AnimatePresence mode="wait">

          {/* IDLE — show form (also shown in "error" phase so user can correct input) */}
          {(phase === "idle" || phase === "error") && (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl flex flex-col gap-5"
            >
              {phase === "error" && (
                <ErrorBanner message={error} onRetry={handleRetry} />
              )}
              <AnalyzeForm onSubmit={handleSubmit} loading={false} />
            </motion.div>
          )}

          {/* LOADING */}
          {phase === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <LoadingPanel />
            </motion.div>
          )}

          {/* RESULT */}
          {phase === "result" && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <Dashboard data={result} onReset={handleReset} />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="relative z-10 flex items-center justify-center px-6 py-4 border-t border-[var(--border)]">
        <p className="text-[11px] font-mono text-[var(--text-muted)]">
          Data is AI-generated for informational purposes only — not financial advice.
        </p>
      </footer>
    </div>
  );
}
