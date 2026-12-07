import { TrendingUp, TrendingDown } from "lucide-react";

function StatCard({
  title,
  value,
  change,
  trend = "up",
  subtitle,
  icon: Icon,
  color = "teal",
}) {
  const colors = {
    teal: "bg-teal-50 text-teal-600 ring-teal-500/15 dark:bg-teal-950/60 dark:text-teal-300",
    blue: "bg-sky-50 text-sky-600 ring-sky-500/15 dark:bg-sky-950/60 dark:text-sky-300",
    green: "bg-emerald-50 text-emerald-600 ring-emerald-500/15 dark:bg-emerald-950/60 dark:text-emerald-300",
    orange: "bg-amber-50 text-amber-600 ring-amber-500/15 dark:bg-amber-950/60 dark:text-amber-300",
    purple: "bg-indigo-50 text-indigo-600 ring-indigo-500/15 dark:bg-indigo-950/60 dark:text-indigo-300",
    red: "bg-rose-50 text-rose-600 ring-rose-500/15 dark:bg-rose-950/60 dark:text-rose-300",
  };

  const isDown = trend === "down";

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/90">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {value}
          </h3>

          {subtitle && (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          )}
        </div>

        {Icon && (
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 ${
              colors[color] || colors.teal
            }`}
          >
            <Icon size={22} />
          </div>
        )}
      </div>

      {change && (
        <p
          className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
            isDown
              ? "bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400"
              : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
          }`}
        >
          {isDown ? <TrendingDown size={13} /> : <TrendingUp size={13} />}
          {change}
        </p>
      )}
    </div>
  );
}

export default StatCard;
