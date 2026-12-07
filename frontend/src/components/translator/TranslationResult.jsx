export default function TranslationResult({ text }) {
  return (
    <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-sm text-teal-900 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200">
      {text || "Translated output will appear here."}
    </div>
  );
}
