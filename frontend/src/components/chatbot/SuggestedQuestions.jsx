export default function SuggestedQuestions({ questions = [], onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {questions.map((q) => (
        <button
          key={q}
          type="button"
          onClick={() => onSelect?.(q)}
          className="rounded-xl border border-teal-200 bg-teal-50/70 px-3 py-1.5 text-xs font-medium text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200"
        >
          {q}
        </button>
      ))}
    </div>
  );
}
