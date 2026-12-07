import { TrendingDown, TrendingUp } from "lucide-react";

function TrendIndicator({ value = "+0%", direction = "up" }) {
  const isDown = direction === "down";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        isDown
          ? "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400"
          : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400"
      }`}
    >
      {isDown ? <TrendingDown size={13} /> : <TrendingUp size={13} />}
      {value}
    </span>
  );
}

export default TrendIndicator;
