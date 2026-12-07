import { Sparkles, TrendingUp } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";

const SUGGESTIONS = [
  { medicine: "Azithromycin 500mg", reason: "High local search demand (+32%) with low neighborhood coverage", suggestedOrder: "120 strips" },
  { medicine: "ORS Sachet WHO", reason: "Seasonal hydration demand surge forecasted for next 2 weeks", suggestedOrder: "200 sachets" },
  { medicine: "Cetirizine 10mg", reason: "Frequent prescription co-dispense with cough/cold remedies", suggestedOrder: "150 strips" },
];

export default function PharmacyRecommendations() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="AI Restock Intelligence"
        title="Pharmacy Recommendations"
        description="Smart reorder suggestions driven by nearby searches and regional disease trends."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {SUGGESTIONS.map((s) => (
          <div key={s.medicine} className="surface-card p-5">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300">
                <Sparkles size={19} />
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 dark:text-teal-400">
                <TrendingUp size={13} /> High Demand
              </span>
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">{s.medicine}</h3>
            <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{s.reason}</p>
            <p className="mt-4 rounded-xl bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-700 dark:bg-teal-950/50 dark:text-teal-300">
              Suggested Reorder: {s.suggestedOrder}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
