import { Pill, MapPin, Package } from "lucide-react";

function MedicineCard({
  name,
  category,
  price,
  pharmacy,
  distance,
  stock,
}) {
  const isAvailable = (stock ?? 0) > 0;

  return (
    <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-teal-700">
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 ring-1 ring-teal-500/15 dark:bg-teal-950/60 dark:text-teal-300">
          <Pill size={23} />
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            isAvailable
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
              : "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
          }`}
        >
          {isAvailable ? "Available" : "Out of stock"}
        </span>
      </div>

      <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
        {name}
      </h3>

      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
        {category}
      </p>

      <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
        <p className="flex items-center gap-2">
          <Package size={15} className="text-teal-600 dark:text-teal-400" />
          Stock: <span className="font-medium">{stock ?? 0} units</span>
        </p>

        <p className="flex items-center gap-2">
          <MapPin size={15} className="text-sky-600 dark:text-sky-400" />
          <span className="truncate">
            {pharmacy || "Pharmacy not specified"}
            {distance ? ` • ${distance}` : ""}
          </span>
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
        <span className="font-display text-lg font-bold text-teal-700 dark:text-teal-400">
          {price != null ? `₹${price}` : "Price unavailable"}
        </span>
        <span className="text-xs font-medium text-slate-400">MRP incl. taxes</span>
      </div>
    </div>
  );
}

export default MedicineCard;
