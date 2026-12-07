import { AlertCircle } from "lucide-react";

function ErrorMessage({ message, className = "" }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className={`flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-300 ${className}`}
    >
      <AlertCircle size={17} className="shrink-0" />
      <span>{message}</span>
    </div>
  );
}

export default ErrorMessage;
