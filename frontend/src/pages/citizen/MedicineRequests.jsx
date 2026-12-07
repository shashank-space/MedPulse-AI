import { useCallback, useState } from "react";
import { Package, Plus, Truck } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import Modal from "../../components/Modal";
import Toast from "../../components/common/Toast";
import useAuth from "../../hooks/useAuth";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import { getStorageItem, setStorageItem } from "../../utils/storage";
import { createCitizenMedicineRequest } from "../../services/workflowHub";

const KEY = "medpulse_citizen_medicine_requests";

const INITIAL = [
  {
    id: "MREQ-101",
    patientName: "Aarav Sharma",
    medicineName: "Paracetamol 500mg",
    quantity: 2,
    pharmacyName: "MedCare Apollo Pharmacy",
    address: "Arera Colony E-4, Bhopal",
    urgent: false,
    status: "DISPATCHED",
    createdAt: "2026-12-03T09:00:00Z",
  },
];

const STATUS_BADGE = {
  REQUESTED: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
  DISPATCHED: "bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300",
  PICKED_UP: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300",
  IN_TRANSIT: "bg-cyan-50 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300",
  DELIVERED: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
};

export default function MedicineRequests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState(() => {
    const stored = getStorageItem(KEY, null);
    if (Array.isArray(stored)) return stored;
    setStorageItem(KEY, INITIAL);
    return INITIAL;
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [form, setForm] = useState({
    medicineName: "",
    quantity: "1",
    pharmacyName: "MedCare Apollo Pharmacy",
    address: user?.location?.city || "Bhopal",
    urgent: false,
  });

  useWorkflowSync(
    useCallback(() => {
      const latest = getStorageItem(KEY, null);
      if (Array.isArray(latest)) setRequests(latest);
    }, [])
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const created = createCitizenMedicineRequest({
      patientName: user?.name || "Citizen",
      phone: user?.phone || "+91 98765 43210",
      ...form,
    });

    const updated = getStorageItem(KEY, [created]);
    setRequests(Array.isArray(updated) ? updated : [created]);
    setModalOpen(false);
    setForm({
      medicineName: "",
      quantity: "1",
      pharmacyName: "MedCare Apollo Pharmacy",
      address: user?.location?.city || "Bhopal",
      urgent: false,
    });
    setToast(`Request ${created.id} sent to ${created.pharmacyName}. You will be notified once dispatched.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Ordering"
        title="Medicine Requests"
        description="Submit medicine orders to pharmacies and track live delivery progress."
        actions={
          <button type="button" onClick={() => setModalOpen(true)} className="btn-primary">
            <Plus size={16} /> New Request
          </button>
        }
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      <div className="grid gap-4 md:grid-cols-2">
        {requests.map((req) => (
          <div key={req.id} className="surface-card p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-2.5 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300">
                  <Package size={19} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white">
                    {req.medicineName} × {req.quantity}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {req.id} • {req.pharmacyName}
                  </p>
                </div>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  STATUS_BADGE[req.status] || STATUS_BADGE.REQUESTED
                }`}
              >
                {String(req.status).replace("_", " ")}
              </span>
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
              <Truck size={13} className="text-teal-600" /> Delivery to: {req.address}
            </p>
          </div>
        ))}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Request Medicine">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            placeholder="Medicine name & strength (e.g. Paracetamol 500mg)"
            value={form.medicineName}
            onChange={(e) => setForm({ ...form, medicineName: e.target.value })}
            required
            className="input-field"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              min="1"
              placeholder="Quantity"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              required
              className="input-field"
            />
            <select
              value={form.pharmacyName}
              onChange={(e) => setForm({ ...form, pharmacyName: e.target.value })}
              className="input-field"
            >
              <option>MedCare Apollo Pharmacy</option>
              <option>City Health Pharmacy</option>
              <option>Wellness Medicos</option>
            </select>
          </div>
          <input
            placeholder="Delivery address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            required
            className="input-field"
          />
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={form.urgent}
              onChange={(e) => setForm({ ...form, urgent: e.target.checked })}
              className="h-4 w-4 accent-teal-600"
            />
            Mark as Urgent Priority Delivery
          </label>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Submit Request
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
