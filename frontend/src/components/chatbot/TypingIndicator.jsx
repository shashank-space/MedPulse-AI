export default function TypingIndicator() {
  return (
    <div className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs text-slate-500 dark:bg-slate-800">
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-500" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-500 [animation-delay:120ms]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-500 [animation-delay:240ms]" />
    </div>
  );
}
