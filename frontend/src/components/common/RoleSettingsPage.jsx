import { useState } from "react";
import { Bell, RotateCcw, Save, Settings, ShieldCheck } from "lucide-react";
import PageHeader from "./PageHeader";
import Button from "../Button";
import Toast from "./Toast";
import { getStorageItem, setStorageItem } from "../../utils/storage";

export default function RoleSettingsPage({
  storageKey,
  eyebrow = "Settings",
  title = "Workspace Settings",
  description = "Configure your portal preferences, alerts, and security options.",
  defaultSettings,
  fields = [],
  toggles = [],
}) {
  const [settings, setSettings] = useState(() => ({
    ...defaultSettings,
    ...(getStorageItem(storageKey, {}) || {}),
  }));
  const [toast, setToast] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    setStorageItem(storageKey, settings);
    setToast("Settings saved successfully.");
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    setStorageItem(storageKey, defaultSettings);
    setToast("Settings restored to defaults.");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        actions={
          <Button variant="secondary" onClick={handleReset}>
            <RotateCcw size={15} />
            Reset Defaults
          </Button>
        }
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      <form onSubmit={handleSave} className="grid gap-6 lg:grid-cols-2">
        <div className="surface-card p-6">
          <div className="mb-5 flex items-center gap-2.5">
            <div className="rounded-xl bg-teal-50 p-2 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300">
              <Settings size={18} />
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Operational Details
            </h2>
          </div>

          <div className="space-y-4">
            {fields.map((field) => (
              <div key={field.key}>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {field.label}
                </label>
                {field.type === "select" ? (
                  <select
                    value={settings[field.key] ?? ""}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        [field.key]: e.target.value,
                      }))
                    }
                    className="input-field"
                  >
                    {field.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type || "text"}
                    value={settings[field.key] ?? ""}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        [field.key]: e.target.value,
                      }))
                    }
                    placeholder={field.placeholder || ""}
                    className="input-field"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="surface-card p-6">
            <div className="mb-5 flex items-center gap-2.5">
              <div className="rounded-xl bg-sky-50 p-2 text-sky-600 dark:bg-sky-950/60 dark:text-sky-300">
                <Bell size={18} />
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Alerts &amp; Automation
              </h2>
            </div>

            <div className="space-y-4">
              {toggles.map((item) => (
                <label
                  key={item.key}
                  className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-100 p-3.5 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/40"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(settings[item.key])}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        [item.key]: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-teal-600"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="surface-card flex items-center justify-between gap-4 p-5">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-teal-600 dark:text-teal-400" size={22} />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Save Workspace Configuration
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Persisted locally and synced when backend is connected.
                </p>
              </div>
            </div>
            <Button type="submit">
              <Save size={16} />
              Save
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
