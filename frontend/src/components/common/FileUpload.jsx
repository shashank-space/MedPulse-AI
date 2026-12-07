import { Upload } from "lucide-react";

function FileUpload({ label = "Upload file", accept, onChange, hint }) {
  return (
    <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-6 text-center transition hover:border-teal-400 hover:bg-teal-50/30 dark:border-slate-700 dark:bg-slate-800/40">
      <div className="mb-2 rounded-xl bg-teal-50 p-2.5 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300">
        <Upload size={20} />
      </div>
      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
        {label}
      </span>
      {hint && <span className="mt-1 text-xs text-slate-400">{hint}</span>}
      <input type="file" accept={accept} onChange={onChange} className="hidden" />
    </label>
  );
}

export default FileUpload;
