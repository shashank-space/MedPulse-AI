import { useState } from "react";
import TranslationToolbar from "./TranslationToolbar";
import TranslationResult from "./TranslationResult";

export default function Translator() {
  const [text, setText] = useState("");
  const [showOriginal, setShowOriginal] = useState(true);

  return (
    <div className="surface-card space-y-4 p-5">
      <TranslationToolbar
        showOriginal={showOriginal}
        onToggle={() => setShowOriginal((p) => !p)}
      />
      {showOriginal && (
        <textarea
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter health guidance to translate..."
          className="input-field resize-none"
        />
      )}
      <TranslationResult text={text} />
    </div>
  );
}
