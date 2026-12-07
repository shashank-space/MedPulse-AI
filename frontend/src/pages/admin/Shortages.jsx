import { useState } from "react";
import { AlertTriangle, Truck } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import Toast from "../../components/common/Toast";
import { getAdminShortages, saveAdminShortages } from "./adminData";

export default function AdminShortages() {
  const [shortages, setShortages] = useState(getAdminShortages);
  const [toast, setToast] = useState("");

  const dispatchTransfer = (item) => {
    const updated = shortages.map((s) =>
      s.id === item.id ? { ...s, status: "DISPATCHED" } : s
    );
    setShortages(updated);
    saveAdminShortages(updated);
    setToast(`Emergency transfer dispatched for ${item.medicine} to ${item.location}.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Risk Mitigation"
        title="Medicine Shortage Alerts"
        description="Respond to critical stockouts across PHCs and pharmacies with immediate transfers."
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      <div className="space-y-3">
        {shortages.map((item) => (
          <div
            key={item.id}
            className="surface-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3.5">
              <div className="rounded-xl bg-rose-50 p-2.5 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300">
                <AlertTriangle size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-slate-900 dark:text-white">
                    {item.medicine}
                  </h3>
                  <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-rose-600 dark:bg-rose-950/60 dark:text-rose-300">
                    {item.severity}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-500">
                  Location: {item.location} • Current: {item.currentUnits} units • Recommended: {item.recommendedUnits} units
                </p>
              </div>
            </div>

            {item.status === "OPEN" ? (
              <button
                type="button"
                onClick={() => dispatchTransfer(item)}
                className="btn-primary text-xs"
              >
                <Truck size={15} /> Dispatch Restock
              </button>
            ) : (
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                Restock Dispatched
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
