export default function OCRResult({ text = "" }) {
  return (
    <div className="surface-card p-4">
      <p className="text-xs font-bold uppercase text-slate-400">Extracted Prescription Text</p>
      <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-200">
        {text || "No OCR text extracted yet."}
      </p>
    </div>
  );
}
