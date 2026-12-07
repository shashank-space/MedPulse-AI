import { useState } from "react";
import { Plus, Layers } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import Table from "../../components/common/Table";
import Modal from "../../components/Modal";
import Toast from "../../components/common/Toast";
import { getStorageItem, setStorageItem } from "../../utils/storage";

const KEY = "medpulse_pharmacy_batches";
const INITIAL = [
  { id: "B-2026-01", medicine: "Paracetamol 500mg", supplier: "Generic Pharma", qty: 500, mfg: "2026-01-10", expiry: "2028-01-10", status: "ACTIVE" },
  { id: "B-2026-02", medicine: "Amoxicillin 500mg", supplier: "HealthCare Labs", qty: 180, mfg: "2025-11-05", expiry: "2027-02-15", status: "ACTIVE" },
  { id: "B-2025-19", medicine: "Insulin Glargine", supplier: "BioCare", qty: 24, mfg: "2025-02-01", expiry: "2026-12-28", status: "EXPIRING_SOON" },
];

export default function PharmacyBatches() {
  const [batches, setBatches] = useState(() => getStorageItem(KEY, INITIAL));
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [form, setForm] = useState({ medicine: "", supplier: "", qty: "100", expiry: "2028-01-01" });

  const addBatch = (e) => {
    e.preventDefault();
    const item = {
      id: `B-${Date.now().toString().slice(-5)}`,
      medicine: form.medicine,
      supplier: form.supplier,
      qty: Number(form.qty) || 0,
      mfg: new Date().toISOString().slice(0, 10),
      expiry: form.expiry,
      status: "ACTIVE",
    };
    const updated = [item, ...batches];
    setBatches(updated);
    setStorageItem(KEY, updated);
    setModalOpen(false);
    setForm({ medicine: "", supplier: "", qty: "100", expiry: "2028-01-01" });
    setToast(`Batch ${item.id} registered.`);
  };

  const columns = [
    { key: "id", label: "Batch #", render: (r) => <span className="font-semibold text-slate-900 dark:text-white">{r.id}</span> },
    { key: "medicine", label: "Medicine" },
    { key: "supplier", label: "Supplier" },
    { key: "qty", label: "Qty", render: (r) => `${r.qty} units` },
    { key: "expiry", label: "Expiry Date" },
    {
      key: "status",
      label: "Status",
      render: (r) => (
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${r.status === "ACTIVE" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"}`}>
          {r.status.replace("_", " ")}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Batch Tracking"
        title="Medicine Batches"
        description="Track lot numbers, supplier origins, and expiry dates."
        actions={
          <button type="button" onClick={() => setModalOpen(true)} className="btn-primary">
            <Plus size={16} /> Add Batch
          </button>
        }
      />
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
      <Table columns={columns} data={batches} />
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Register New Batch">
        <form onSubmit={addBatch} className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Layers size={14} /> Enter lot details for inventory traceability.
          </div>
          <input placeholder="Medicine Name" value={form.medicine} onChange={(e) => setForm({ ...form, medicine: e.target.value })} required className="input-field" />
          <input placeholder="Supplier Name" value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })} required className="input-field" />
          <div className="grid grid-cols-2 gap-3">
            <input type="number" min="1" placeholder="Quantity" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} required className="input-field" />
            <input type="date" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })} required className="input-field" />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Save Batch</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
