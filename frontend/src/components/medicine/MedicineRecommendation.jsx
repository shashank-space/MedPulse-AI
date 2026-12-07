import { Sparkles } from "lucide-react";

export default function MedicineRecommendation({ name, reason }) {
  return (
    <div className="surface-card p-4">
      <p className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
        <Sparkles size={15} className="text-teal-600" /> {name}
      </p>
      {reason && <p className="mt-1 text-xs text-slate-500">{reason}</p>}
    </div>
  );
}
