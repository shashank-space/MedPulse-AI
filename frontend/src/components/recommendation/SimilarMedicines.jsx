export default function SimilarMedicines({ items = [] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((m) => (
        <span key={m} className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
          {m}
        </span>
      ))}
    </div>
  );
}
