/**
 * AnalyzeForm.jsx
 * The landing / input panel.
 * Handles its own validation; calls onSubmit(payload) when ready.
 */
import { useState } from "react";
import { motion } from "framer-motion";
import { Globe, Building2, Zap } from "lucide-react";

const EXAMPLE_EVENTS = [
  "US-China Trade Relations",
  "Middle East Tensions 2026",
  "Eastern Europe Conflict",
  "France Economic Transition 2025",
  "Middle East Energy Shifts",
];

export default function AnalyzeForm({ onSubmit, loading }) {
  const [event, setEvent]       = useState("");
  const [business, setBusiness] = useState("");
  const [touched, setTouched]   = useState({ event: false, business: false });

  const eventError    = touched.event    && event.trim().length < 4;
  const businessError = touched.business && business.trim().length < 3;
  const canSubmit     = event.trim().length >= 4 && business.trim().length >= 3;

  function handleSubmit(e) {
    e.preventDefault();
    setTouched({ event: true, business: true });
    if (!canSubmit || loading) return;
    onSubmit({ event: event.trim(), business: business.trim() });
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* ── Header ──────────────────────────────────────────── */}
      <div className="mb-10">
        <div className="flex items-center gap-2.5 mb-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-widest uppercase border border-accent/30 text-accent bg-accent/5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-ring inline-block" />
            Intelligence Engine
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-white mb-4">
          Global Event
          <br />
          <span className="text-accent text-glow">Impact Analyser</span>
        </h1>

        <p className="text-[var(--text-secondary)] text-base max-w-md leading-relaxed">
          Describe a global event and your business. The AI returns a
          structured risk, opportunity and sector analysis in seconds.
        </p>
      </div>

      {/* ── Form ────────────────────────────────────────────── */}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

        {/* Event field */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[var(--text-secondary)] mb-2">
            <Globe className="w-3.5 h-3.5" />
            Global Event
          </label>

          {/* Quick-fill chips */}
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {EXAMPLE_EVENTS.map((eg) => (
              <button
                key={eg}
                type="button"
                onClick={() => setEvent(eg)}
                className={`
                  text-[11px] font-mono px-2.5 py-1 rounded-full border transition-all duration-150
                  ${event === eg
                    ? "border-accent/60 bg-accent/10 text-accent"
                    : "border-[var(--border)] text-[var(--text-muted)] hover:border-accent/30 hover:text-accent/70"
                  }
                `}
              >
                {eg}
              </button>
            ))}
          </div>

          <textarea
            value={event}
            onChange={(e) => setEvent(e.target.value)}
            onBlur={() => setTouched((p) => ({ ...p, event: true }))}
            placeholder="e.g. US-China tariff escalation affecting semiconductor supply chains…"
            rows={3}
            disabled={loading}
            className={`
              w-full resize-none rounded-xl px-4 py-3 text-sm font-body
              bg-[var(--bg-card)] text-[var(--text-primary)]
              placeholder:text-[var(--text-muted)]
              border transition-all duration-200
              disabled:opacity-50 disabled:cursor-not-allowed
              ${eventError
                ? "border-rose-500/60 focus:border-rose-400"
                : "border-[var(--border)] focus:border-accent/60 focus:shadow-[0_0_0_3px_rgba(79,142,247,0.1)]"
              }
              outline-none
            `}
          />
          {eventError && (
            <p className="mt-1.5 text-xs text-rose-400 font-mono">Please describe the event (at least 4 characters).</p>
          )}
        </div>

        {/* Business field */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[var(--text-secondary)] mb-2">
            <Building2 className="w-3.5 h-3.5" />
            Your Business
          </label>

          <input
            type="text"
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            onBlur={() => setTouched((p) => ({ ...p, business: true }))}
            placeholder="e.g. mid-size textile exporter based in Surat with US and EU clients"
            disabled={loading}
            className={`
              w-full rounded-xl px-4 py-3 text-sm font-body
              bg-[var(--bg-card)] text-[var(--text-primary)]
              placeholder:text-[var(--text-muted)]
              border transition-all duration-200
              disabled:opacity-50 disabled:cursor-not-allowed
              ${businessError
                ? "border-rose-500/60 focus:border-rose-400"
                : "border-[var(--border)] focus:border-accent/60 focus:shadow-[0_0_0_3px_rgba(79,142,247,0.1)]"
              }
              outline-none
            `}
          />
          {businessError && (
            <p className="mt-1.5 text-xs text-rose-400 font-mono">Please describe your business.</p>
          )}
        </div>

        {/* Submit */}
        <motion.button
          type="submit"
          disabled={loading || !canSubmit}
          whileHover={!loading && canSubmit ? { scale: 1.015 } : {}}
          whileTap={!loading && canSubmit ? { scale: 0.985 } : {}}
          className={`
            relative flex items-center justify-center gap-2.5
            px-7 py-3.5 rounded-xl text-sm font-display font-semibold uppercase tracking-wider
            transition-all duration-200 overflow-hidden
            ${canSubmit && !loading
              ? "bg-accent text-white shadow-glow-accent hover:bg-blue-400 cursor-pointer"
              : "bg-[var(--bg-card)] text-[var(--text-muted)] border border-[var(--border)] cursor-not-allowed"
            }
          `}
        >
          {loading ? (
            <>
              <Spinner />
              Analysing…
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              Analyse Impact
            </>
          )}
        </motion.button>
      </form>
    </motion.section>
  );
}

function Spinner() {
  return (
    <svg
      className="w-4 h-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" />
      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
    </svg>
  );
}
