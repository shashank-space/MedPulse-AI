import { useState } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import Toast from "../../components/common/Toast";

const INITIAL = [
  { id: "EXP-01", medicine: "Insulin Glargine", batch: "B-2025-19", qty: 24, daysLeft: 25, status: "ACTION_REQUIRED" },
  { id: "EXP-02", medicine: "Cough Syrup 100ml", batch: "B-2025-11", qty: 15, daysLeft: 42, status: "DISCOUNTED" },
  { id: "EXP-03", medicine: "Eye Drops 10ml", batch: "B-2025-04", qty: 8, daysLeft: 12, status: "ACTION_REQUIRED" },
];

export default function ExpiryManagement() {
  const [items, setItems] = useState(INITIAL);
  const [toast, setToast] = useState("");

  const markHandled = (id, status) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
    setToast(`Updated batch status to ${status}.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Quality & Compliance"
        title="Expiry Management"
        description="Prioritize near-expiry stock for returns, transfers, or clearance."
      />
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="surface-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300">
                <AlertTriangle size={19} />
              </div>
              <div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white">
                  {item.medicine} <span className="text-xs font-normal text-slate-400">({item.batch})</span>
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {item.qty} units remaining • Expires in {item.daysLeft} days
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {item.status === "ACTION_REQUIRED" ? (
                <>
                  <button type="button" onClick={() => markHandled(item.id, "RETURN_INITIATED")} className="btn-secondary px-3 py-1.5 text-xs">
                    Return to Supplier
                  </button>
                  <button type="button" onClick={() => markHandled(item.id, "CLEARED")} className="btn-primary px-3 py-1.5 text-xs">
                    <CheckCircle2 size={14} /> Mark Cleared
                  </button>
                </>
              ) : (
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  {item.status.replace("_", " ")}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
