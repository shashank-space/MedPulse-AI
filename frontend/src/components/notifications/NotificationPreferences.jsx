import { useState } from "react";

function NotificationPreferences({ initial = { email: true, sms: false, push: true }, onSave }) {
  const [prefs, setPrefs] = useState(initial);

  return (
    <div className="surface-card space-y-3 p-5">
      <h3 className="font-display font-bold text-slate-900 dark:text-white">
        Notification Channels
      </h3>
      {Object.entries(prefs).map(([key, val]) => (
        <label key={key} className="flex items-center justify-between text-sm capitalize text-slate-700 dark:text-slate-300">
          <span>{key} Alerts</span>
          <input
            type="checkbox"
            checked={val}
            onChange={(e) => {
              const next = { ...prefs, [key]: e.target.checked };
              setPrefs(next);
              onSave?.(next);
            }}
            className="h-4 w-4 accent-teal-600"
          />
        </label>
      ))}
    </div>
  );
}

export default NotificationPreferences;
