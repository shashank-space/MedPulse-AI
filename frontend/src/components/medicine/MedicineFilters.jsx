export default function MedicineFilters({ categories = [], selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          onClick={() => onSelect?.(cat)}
          className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
            selected === cat ? "bg-teal-600 text-white" : "border border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
