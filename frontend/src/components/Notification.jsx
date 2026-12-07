import { Bell, CheckCircle, AlertTriangle, Info } from "lucide-react";

function Notification({ title, message, type = "info", time }) {
  const styles = {
    info: {
      icon: Info,
      color: "bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-300",
    },
    success: {
      icon: CheckCircle,
      color:
        "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300",
    },
    warning: {
      icon: AlertTriangle,
      color:
        "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300",
    },
    default: {
      icon: Bell,
      color: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
    },
  };

  const selected = styles[type] || styles.default;
  const Icon = selected.icon;

  return (
    <div className="flex gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900/90">
      <div className={`h-fit rounded-xl p-2.5 ${selected.color}`}>
        <Icon size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <h4 className="font-semibold text-slate-900 dark:text-white">
          {title}
        </h4>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {message}
        </p>

        {time && (
          <p className="mt-2 text-xs text-slate-400">{time}</p>
        )}
      </div>
    </div>
  );
}

export default Notification;
