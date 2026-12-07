import { useState } from "react";
import { Save } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import Toast from "../../components/common/Toast";
import { getDoctorSchedule, saveDoctorSchedule } from "./doctorData";

export default function DoctorSchedule() {
  const [schedule, setSchedule] = useState(getDoctorSchedule);
  const [toast, setToast] = useState("");

  const updateDay = (idx, field, value) => {
    setSchedule((prev) => ({
      ...prev,
      days: prev.days.map((d, i) => (i === idx ? { ...d, [field]: value } : d)),
    }));
  };

  const handleSave = () => {
    saveDoctorSchedule(schedule);
    setToast("Weekly consultation schedule updated.");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Availability"
        title="Doctor Schedule"
        description="Configure your weekly clinic hours, video consultation windows, and slot length."
        actions={
          <button type="button" onClick={handleSave} className="btn-primary">
            <Save size={16} /> Save Schedule
          </button>
        }
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      <div className="surface-card p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Consultation Slot Duration
            </p>
            <p className="text-xs text-slate-500">Default appointment length</p>
          </div>
          <select
            value={schedule.slotDuration}
            onChange={(e) =>
              setSchedule((prev) => ({ ...prev, slotDuration: e.target.value }))
            }
            className="input-field w-40"
          >
            <option value="15 mins">15 mins</option>
            <option value="20 mins">20 mins</option>
            <option value="30 mins">30 mins</option>
          </select>
        </div>

        <div className="space-y-3">
          {schedule.days.map((row, idx) => (
            <div
              key={row.day}
              className="grid items-center gap-3 rounded-xl border border-slate-100 p-3.5 dark:border-slate-800 sm:grid-cols-12"
            >
              <label className="flex items-center gap-2.5 sm:col-span-3">
                <input
                  type="checkbox"
                  checked={row.enabled}
                  onChange={(e) => updateDay(idx, "enabled", e.target.checked)}
                  className="h-4 w-4 accent-teal-600"
                />
                <span className="font-semibold text-slate-800 dark:text-white">
                  {row.day}
                </span>
              </label>

              <div className="flex items-center gap-2 sm:col-span-5">
                <input
                  type="time"
                  value={row.start}
                  disabled={!row.enabled}
                  onChange={(e) => updateDay(idx, "start", e.target.value)}
                  className="input-field py-2 disabled:opacity-50"
                />
                <span className="text-xs text-slate-400">to</span>
                <input
                  type="time"
                  value={row.end}
                  disabled={!row.enabled}
                  onChange={(e) => updateDay(idx, "end", e.target.value)}
                  className="input-field py-2 disabled:opacity-50"
                />
              </div>

              <div className="sm:col-span-4">
                <select
                  value={row.mode}
                  disabled={!row.enabled}
                  onChange={(e) => updateDay(idx, "mode", e.target.value)}
                  className="input-field py-2 disabled:opacity-50"
                >
                  <option value="Clinic & Video">Clinic &amp; Video</option>
                  <option value="Clinic Only">Clinic Only</option>
                  <option value="Video Only">Video Only</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
