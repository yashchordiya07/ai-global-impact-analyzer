/**
 * LoadingPanel.jsx
 * Shown while the POST /api/analyze request is in flight.
 * Uses shimmer skeletons that mirror the real dashboard layout,
 * so the page doesn't jump when results arrive.
 */
import { motion } from "framer-motion";

function SkeletonBar({ w = "100%", h = "12px", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className="skeleton rounded-md"
      style={{ width: w, height: h }}
    />
  );
}

function SkeletonCard({ delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 flex flex-col gap-3"
    >
      <SkeletonBar w="55%" h="11px" />
      <SkeletonBar w="90%" h="9px" delay={0.05} />
      <SkeletonBar w="75%" h="9px" delay={0.1} />
    </motion.div>
  );
}

const STEPS = [
  "Fetching live exchange rates…",
  "Pulling recent headlines…",
  "Running parallel AI analysis…",
  "Structuring impact report…",
];

export default function LoadingPanel() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full max-w-4xl mx-auto"
    >
      {/* Step indicator */}
      <div className="mb-8 rounded-xl border border-accent/20 bg-accent/5 px-5 py-4">
        <p className="text-xs font-mono text-accent uppercase tracking-widest mb-3">Processing</p>
        <div className="flex flex-col gap-2">
          {STEPS.map((step, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.55 }}
              className="flex items-center gap-2.5 text-xs text-[var(--text-secondary)] font-mono"
            >
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.6, delay: i * 0.55 }}
                className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
              />
              {step}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Skeleton dashboard */}
      <div className="flex flex-col gap-4">
        {/* Summary skeleton */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5 flex flex-col gap-3">
          <SkeletonBar w="30%" h="10px" />
          <SkeletonBar w="95%" h="13px" delay={0.05} />
          <SkeletonBar w="80%" h="13px" delay={0.1} />
        </div>

        {/* Two-col cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[0.1, 0.2, 0.3, 0.4].map((d, i) => (
            <SkeletonCard key={i} delay={d} />
          ))}
        </div>

        {/* Wide card */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5 flex flex-col gap-3">
          <SkeletonBar w="25%" h="10px" />
          <div className="flex gap-3 mt-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex-1 skeleton rounded-lg h-20" />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
