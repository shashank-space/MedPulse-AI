import { useCallback, useState } from "react";
import { Truck } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import Toast from "../../components/common/Toast";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import { createDeliveryDispatch } from "../../services/workflowHub";
import { getStorageItem, setStorageItem } from "../../utils/storage";

const KEY = "medpulse_pharmacy_transfer_requests";
const INITIAL = [
  { id: "TR-401", sourceType: "PHC_REQUEST", requester: "Sehore District PHC", medicine: "Paracetamol 500mg", qty: 200, address: "Main Hospital Road, Sehore", priority: "URGENT", status: "PENDING" },
  { id: "TR-402", sourceType: "PHARMACY_TRANSFER", requester: "City Health Pharmacy", medicine: "Cetirizine 10mg", qty: 80, address: "New Market, Bhopal", priority: "NORMAL", status: "PENDING" },
];

export default function TransferRequests() {
  const [requests, setRequests] = useState(() => getStorageItem(KEY, INITIAL));
  const [toast, setToast] = useState("");

  useWorkflowSync(
    useCallback(() => {
      const latest = getStorageItem(KEY, null);
      if (Array.isArray(latest)) setRequests(latest);
    }, [])
  );

  const approveAndDispatch = (req) => {
    const updated = requests.map((r) => (r.id === req.id ? { ...r, status: "DISPATCHED" } : r));
    setRequests(updated);
    setStorageItem(KEY, updated);
    createDeliveryDispatch({
      orderRef: req.id,
      medicineSummary: `${req.medicine} (${req.qty} units)`,
      pickupName: "MedCare Apollo Pharmacy",
      pickupAddress: "MP Nagar Zone 2, Bhopal",
      dropoffName: req.requester,
      dropoffAddress: req.address || (req.requester.includes("PHC") ? "Main Hospital Road, Sehore" : "New Market, Bhopal"),
      phone: req.phone || "+91 98765 43210",
      priority: req.priority || "NORMAL",
    });
    setToast(`Approved ${req.id} and dispatched to Delivery Partner queue.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Incoming Orders & Transfers"
        title="Incoming Medicine & Transfer Requests"
        description="Approve citizen orders and PHC stock requests to dispatch them to Delivery Partners."
      />
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
      <div className="space-y-3">
        {requests.map((req) => (
          <div key={req.id} className="surface-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display font-bold text-slate-900 dark:text-white">
                  {req.medicine} ({req.qty} units)
                </h3>
                {req.sourceType && (
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {req.sourceType.replace("_", " ")}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {req.id} • Requested by {req.requester} {req.address ? `• ${req.address}` : ""} • Priority: {req.priority}
              </p>
            </div>
            {req.status === "PENDING" ? (
              <button type="button" onClick={() => approveAndDispatch(req)} className="btn-primary text-xs">
                <Truck size={15} /> Pack &amp; Dispatch Delivery
              </button>
            ) : (
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                {String(req.status).replace("_", " ")}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
