import { motion } from "framer-motion";
import {
  Globe, Building2, TrendingDown, TrendingUp,
  Zap, Shield, FileText, Newspaper,
  RotateCcw
} from "lucide-react";

/* =========================
   🔥 NORMALIZER (FIX + UPGRADE)
========================= */

const normalizeList = (list, type = "generic") => {
  if (!Array.isArray(list)) return [];

  return list.map((item, index) => {
    if (typeof item === "string") {
      return {
        title: item,
        description: "",
        weight: 5,
        number: index + 1,
      };
    }

    return {
      title:
        item.factor ||
        item.opportunity ||
        item.action ||
        item.title ||
        "Unknown",
      description: item.description || "",
      weight: item.weight || item.priority || 5,
      number: index + 1,
    };
  });
};

/* =========================
   🎨 UI HELPERS
========================= */

const getBarColor = (weight) => {
  if (weight >= 7) return "bg-red-500";
  if (weight >= 4) return "bg-yellow-500";
  return "bg-green-500";
};

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

function SectionLabel({ icon: Icon, children }) {
  return (
    <div className="flex items-center gap-2 text-xs uppercase mb-3 text-gray-400">
      <Icon className="w-4 h-4" />
      {children}
    </div>
  );
}

function Card({ children }) {
  return (
    <motion.div
      variants={itemVariants}
      className="rounded-xl border border-gray-800 bg-black/40 p-5"
    >
      {children}
    </motion.div>
  );
}

/* =========================
   📊 BULLET LIST (INVESTOR UI)
========================= */

function BulletList({ items }) {
  if (!items.length) {
    return <p className="text-gray-500 text-sm">No data available</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => (
        <div key={i}>
          <div className="flex justify-between text-sm font-medium">
            <span>{item.title}</span>
            <span className="text-xs text-gray-400">
              {item.weight}/10
            </span>
          </div>

          <div className="w-full bg-gray-800 h-2 rounded mt-1">
            <div
              className={`${getBarColor(item.weight)} h-2 rounded`}
              style={{ width: `${item.weight * 10}%` }}
            />
          </div>

          {item.description && (
            <p className="text-xs text-gray-400 mt-1">
              {item.description}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

/* =========================
   🚀 MAIN DASHBOARD
========================= */

export default function Dashboard({ data, onReset }) {
  const riskFactors = normalizeList(data.risk_factors);
  const headwinds = normalizeList(data.headwinds);
  const opportunities = normalizeList(data.opportunities);
  const actions = normalizeList(data.actions);

  const score = data.resilience_score ?? 5;
  const scorePct = score * 10;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="max-w-4xl mx-auto flex flex-col gap-4"
    >
      {/* HEADER */}
      <Card>
        <div className="flex justify-between items-center">
          <div className="flex gap-6 text-sm">
            <div className="flex gap-2 items-center">
              <Globe size={16} />
              {data.event}
            </div>
            <div className="flex gap-2 items-center">
              <Building2 size={16} />
              {data.business}
            </div>
          </div>

          <button onClick={onReset}>
            <RotateCcw />
          </button>
        </div>
      </Card>

      {/* SUMMARY */}
      <Card>
        <SectionLabel icon={FileText}>Summary</SectionLabel>
        <p>{data.summary}</p>
      </Card>

      {/* CONTEXT */}
      <Card>
        <SectionLabel icon={Newspaper}>Context</SectionLabel>
        <p>{data.context_insight}</p>
      </Card>

      {/* RISKS */}
      <Card>
        <SectionLabel icon={TrendingDown}>Risk Factors</SectionLabel>
        <BulletList items={riskFactors} />
      </Card>

      {/* HEADWINDS + OPPORTUNITIES */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <SectionLabel icon={TrendingDown}>Headwinds</SectionLabel>
          <BulletList items={headwinds} />
        </Card>

        <Card>
          <SectionLabel icon={TrendingUp}>Opportunities</SectionLabel>
          <BulletList items={opportunities} />
        </Card>
      </div>

      {/* ACTIONS */}
      <Card>
        <SectionLabel icon={Zap}>Recommended Actions</SectionLabel>

        {actions.length === 0 ? (
          <p className="text-gray-500">No actions available</p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {actions.map((a, i) => (
              <div key={i} className="border border-gray-700 p-3 rounded">
                <div className="text-sm font-semibold">{a.title}</div>
                {a.description && (
                  <p className="text-xs text-gray-400 mt-1">
                    {a.description}
                  </p>
                )}
                <div className="text-xs mt-2 text-gray-500">
                  Priority: {a.weight}/10
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* SECTOR IMPACT (NEW) */}
      {data.sector_impact?.length > 0 && (
        <Card>
          <SectionLabel icon={Building2}>Sector Impact</SectionLabel>

          <div className="grid grid-cols-3 gap-3">
            {data.sector_impact.map((s, i) => (
              <div key={i} className="border border-gray-700 p-3 rounded">
                <div className="font-semibold">{s.sector}</div>
                <div
                  className={
                    s.impact === "negative"
                      ? "text-red-400"
                      : "text-green-400"
                  }
                >
                  {s.impact}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* RESILIENCE */}
      <Card>
        <SectionLabel icon={Shield}>Resilience Score</SectionLabel>

        <div className="flex items-center gap-4">
          <div className="text-4xl font-bold">{score}</div>

          <div className="flex-1 bg-gray-800 h-2 rounded">
            <div
              className="bg-green-500 h-2 rounded"
              style={{ width: `${scorePct}%` }}
            />
          </div>
        </div>

        <p className="text-sm text-gray-400 mt-2">
          {data.resilience_rationale}
        </p>

        <p className="text-xs text-gray-500 mt-1">
          Confidence: {data.confidence_score ?? 0}%
        </p>
      </Card>

      {/* RESET */}
      <div className="text-center">
        <button onClick={onReset} className="text-sm text-gray-400">
          Run another analysis
        </button>
      </div>
    </motion.div>
  );
}