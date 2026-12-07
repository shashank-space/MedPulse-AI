export default function TransferTimeline({ steps = ["Requested", "Approved", "In Transit", "Completed"], activeIndex = 1 }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {steps.map((step, idx) => (
        <span
          key={step}
          className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
            idx <= activeIndex
              ? "bg-teal-600 text-white"
              : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
          }`}
        >
          {step}
        </span>
      ))}
    </div>
  );
}
