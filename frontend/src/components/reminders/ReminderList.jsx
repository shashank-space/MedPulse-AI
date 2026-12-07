import { Bell } from "lucide-react";

export default function ReminderList({ items = [] }) {
  if (items.length === 0) return <p className="text-sm text-slate-500">No reminders scheduled.</p>;
  return (
    <div className="space-y-2.5">
      {items.map((item) => (
        <div key={item.id} className="surface-card flex items-center justify-between p-3.5 text-sm">
          <span className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
            <Bell size={15} className="text-teal-600" /> {item.medicine}
          </span>
          <span className="text-xs font-medium text-slate-500">{item.time}</span>
        </div>
      ))}
    </div>
  );
}
