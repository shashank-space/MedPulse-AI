import { AlertTriangle } from "lucide-react";

export default function StockAlert({ medicine, remaining }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
      <AlertTriangle size={17} />
      <span>{medicine}: only {remaining} units remaining.</span>
    </div>
  );
}
