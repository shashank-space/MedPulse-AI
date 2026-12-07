import { Bot } from "lucide-react";

export default function ChatHeader({ title = "MedPulse AI Assistant", subtitle = "General health guidance" }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-100 p-4 dark:border-slate-800">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 text-white">
        <Bot size={20} />
      </div>
      <div>
        <h3 className="font-display font-bold text-slate-900 dark:text-white">{title}</h3>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>
    </div>
  );
}
