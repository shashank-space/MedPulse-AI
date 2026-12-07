import { useCallback, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import Table from "../../components/common/Table";
import Toast from "../../components/common/Toast";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import { createDeliveryDispatch } from "../../services/workflowHub";
import { getAdminTransfers, saveAdminTransfers } from "./adminData";

export default function AdminTransfers() {
  const [transfers, setTransfers] = useState(getAdminTransfers);
  const [toast, setToast] = useState("");

  useWorkflowSync(
    useCallback(() => {
      setTransfers(getAdminTransfers());
    }, [])
  );

  const approveTransfer = (trf) => {
    const next = trf.status === "PENDING" ? "IN_TRANSIT" : "COMPLETED";
    const updated = transfers.map((t) =>
      t.id === trf.id ? { ...t, status: next } : t
    );
    setTransfers(updated);
    saveAdminTransfers(updated);
    if (next === "IN_TRANSIT") {
      createDeliveryDispatch({
        orderRef: trf.id,
        medicineSummary: `${trf.medicine} (${trf.qty} units)`,
        pickupName: trf.from,
        pickupAddress: "Medical Supply Depot",
        dropoffName: trf.to,
        dropoffAddress: "Receiving Facility",
        priority: "NORMAL",
      });
    }
    setToast(`Transfer ${trf.id} updated to ${next.replace("_", " ")}.`);
  };

  const columns = [
    { key: "id", label: "Transfer ID", render: (r) => <span className="font-semibold text-slate-900 dark:text-white">{r.id}</span> },
    { key: "medicine", label: "Medicine" },
    { key: "from", label: "Source" },
    { key: "to", label: "Destination" },
    { key: "qty", label: "Qty", render: (r) => `${r.qty} units` },
    {
      key: "status",
      label: "Status",
      render: (r) => (
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            r.status === "COMPLETED"
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
              : r.status === "IN_TRANSIT"
              ? "bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300"
              : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
          }`}
        >
          {r.status.replace("_", " ")}
        </span>
      ),
    },
    {
      key: "action",
      label: "Action",
      render: (r) =>
        r.status !== "COMPLETED" ? (
          <button
            type="button"
            onClick={() => approveTransfer(r)}
            className="btn-secondary px-3 py-1.5 text-xs"
          >
            <CheckCircle2 size={14} />
            {r.status === "PENDING" ? "Approve Dispatch" : "Mark Completed"}
          </button>
        ) : (
          <span className="text-xs text-slate-400">Settled</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Inter-Facility Logistics"
        title="Network Stock Transfers"
        description="Approve and track medicine reallocations between depots, pharmacies, and PHCs."
      />
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
      <Table columns={columns} data={transfers} />
    </div>
  );
}
