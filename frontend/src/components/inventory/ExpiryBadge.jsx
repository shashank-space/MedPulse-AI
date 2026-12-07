export default function ExpiryBadge({ daysLeft = 90 }) {
  const urgent = daysLeft <= 30;
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${urgent ? "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300" : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"}`}>
      {daysLeft} days left
    </span>
  );
}
