import { Mic } from "lucide-react";
import useSpeechRecognition from "../../hooks/useSpeechRecognition";

export default function VoiceInput({ onTranscript }) {
  const { supported, listening, startListening } = useSpeechRecognition();
  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={() => {
        startListening();
        onTranscript?.();
      }}
      className={`rounded-xl p-2 ${listening ? "bg-rose-100 text-rose-600" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}
      title="Voice input"
    >
      <Mic size={16} />
    </button>
  );
}
