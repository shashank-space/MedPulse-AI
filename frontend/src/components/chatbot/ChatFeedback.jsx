import { ThumbsUp, ThumbsDown } from "lucide-react";

export default function ChatFeedback({ onFeedback }) {
  return (
    <div className="flex items-center gap-2 text-xs text-slate-400">
      <span>Helpful?</span>
      <button type="button" onClick={() => onFeedback?.("up")} className="hover:text-teal-600" aria-label="Thumbs up">
        <ThumbsUp size={13} />
      </button>
      <button type="button" onClick={() => onFeedback?.("down")} className="hover:text-rose-500" aria-label="Thumbs down">
        <ThumbsDown size={13} />
      </button>
    </div>
  );
}
