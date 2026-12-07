export default function RecommendationCard({ title, reason, badge }) {
  return (
    <div className="surface-card p-4">
      <div className="flex items-center justify-between gap-2">
        <h4 className="font-display font-bold text-slate-900 dark:text-white">{title}</h4>
        {badge && <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700">{badge}</span>}
      </div>
      {reason && <p className="mt-1.5 text-xs text-slate-500">{reason}</p>}
    </div>
  );
}
