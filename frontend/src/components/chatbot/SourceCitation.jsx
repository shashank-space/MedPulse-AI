export default function SourceCitation({ source = "MedPulse Clinical Reference" }) {
  return (
    <span className="inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
      Source: {source}
    </span>
  );
}
