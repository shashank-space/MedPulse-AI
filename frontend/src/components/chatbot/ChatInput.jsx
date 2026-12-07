import { useState } from "react";
import { Send } from "lucide-react";

export default function ChatInput({ onSend, disabled = false }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || disabled) return;
    onSend?.(text.trim());
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 border-t border-slate-100 p-3 dark:border-slate-800">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask a general health question..."
        className="input-field flex-1"
      />
      <button type="submit" disabled={disabled} className="btn-primary px-4">
        <Send size={16} />
      </button>
    </form>
  );
}
