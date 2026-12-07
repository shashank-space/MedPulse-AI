export default function StockBadge({ quantity = 0, threshold = 20 }) {
  const status = quantity <= 0 ? "Out of Stock" : quantity <= threshold ? "Low Stock" : "In Stock";
  const cls =
    quantity <= 0
      ? "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
      : quantity <= threshold
      ? "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
      : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300";
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>{status}</span>;
}
