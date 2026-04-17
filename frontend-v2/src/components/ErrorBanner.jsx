/**
 * ErrorBanner.jsx
 * Displayed when the API call fails (network error, 503, etc.).
 */
import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function ErrorBanner({ message, onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="w-full max-w-2xl mx-auto rounded-xl border border-rose-500/30 bg-rose-500/8 px-5 py-4"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-display font-semibold text-rose-300 mb-0.5">Analysis failed</p>
          <p className="text-xs text-rose-400/80 font-mono break-words leading-relaxed">
            {message || "Could not reach the backend. Ensure FastAPI and Ollama are both running."}
          </p>
        </div>
        {onRetry && (
          <button
            onClick={onRetry}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-500/30 text-rose-400 text-xs font-mono hover:bg-rose-500/10 transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            Retry
          </button>
        )}
      </div>
    </motion.div>
  );
}
