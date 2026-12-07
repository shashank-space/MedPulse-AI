import { Clock } from "lucide-react";

export default function RecentActivity({ activities = [] }) {
  return (
    <div className="surface-card p-5">
      <h3 className="flex items-center gap-2 font-display font-bold text-slate-900 dark:text-white">
        <Clock size={18} className="text-teal-600" /> Recent Activity
      </h3>
      <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
        {activities.length === 0 ? (
          <li>No recent activity.</li>
        ) : (
          activities.map((act, idx) => (
            <li key={idx} className="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800/60">
              {act.title || act.message || String(act)}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
