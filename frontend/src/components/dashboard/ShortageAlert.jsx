import { AlertCircle } from "lucide-react";

export default function ShortageAlert({ items = [] }) {
  return (
    <div className="surface-card p-5">
      <h3 className="flex items-center gap-2 font-display font-bold text-slate-900 dark:text-white">
        <AlertCircle size={18} className="text-rose-500" /> Shortage Alerts
      </h3>
      <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
        {items.length === 0 ? <li>No active shortages.</li> : items.map((i, idx) => <li key={idx}>{i.medicine || i.name}</li>)}
      </ul>
    </div>
  );
}
