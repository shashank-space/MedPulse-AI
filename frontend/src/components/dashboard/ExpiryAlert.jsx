import { AlertTriangle } from "lucide-react";

export default function ExpiryAlert({ items = [] }) {
  return (
    <div className="surface-card p-5">
      <h3 className="flex items-center gap-2 font-display font-bold text-slate-900 dark:text-white">
        <AlertTriangle size={18} className="text-amber-500" /> Expiry Alerts
      </h3>
      <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
        {items.length === 0 ? <li>No items expiring soon.</li> : items.map((i, idx) => <li key={idx}>{i.name || i.medicine}</li>)}
      </ul>
    </div>
  );
}
