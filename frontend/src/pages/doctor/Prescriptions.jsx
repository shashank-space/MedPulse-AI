import { useState } from "react";
import { FileText, Plus, Trash2 } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import Modal from "../../components/Modal";
import Toast from "../../components/common/Toast";
import {
  getDoctorPatients,
  getDoctorPrescriptions,
  saveDoctorPrescriptions,
} from "./doctorData";
import { pushRoleNotification, appendAuditLog } from "../../services/workflowHub";

export default function DoctorPrescriptions() {
  const patients = getDoctorPatients();
  const [prescriptions, setPrescriptions] = useState(getDoctorPrescriptions);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState("");

  const [patientName, setPatientName] = useState(patients[0]?.name || "");
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");
  const [medicines, setMedicines] = useState([
    { name: "", dosage: "", frequency: "Twice daily", duration: "5 days" },
  ]);

  const addMedRow = () =>
    setMedicines((prev) => [
      ...prev,
      { name: "", dosage: "", frequency: "Once daily", duration: "5 days" },
    ]);

  const updateMedRow = (idx, key, val) =>
    setMedicines((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [key]: val } : row))
    );

  const removeMedRow = (idx) =>
    setMedicines((prev) => prev.filter((_, i) => i !== idx));

  const handleCreate = (e) => {
    e.preventDefault();
    const validMeds = medicines.filter((m) => m.name.trim());
    if (!patientName || !diagnosis.trim() || validMeds.length === 0) return;

    const newRx = {
      id: `RX-${Date.now().toString().slice(-4)}`,
      patientName,
      diagnosis: diagnosis.trim(),
      medicines: validMeds,
      issuedAt: new Date().toISOString().slice(0, 10),
      notes: notes.trim(),
    };

    const updated = [newRx, ...prescriptions];
    setPrescriptions(updated);
    saveDoctorPrescriptions(updated);

    // Sync directly to Citizen's prescriptions storage so Citizen sees it immediately
    try {
      const citizenList = JSON.parse(localStorage.getItem("medpulse_demo_prescriptions") || "[]");
      const citizenEntry = {
        id: newRx.id,
        title: newRx.diagnosis,
        doctor: "Dr. Ananya Verma",
        date: newRx.issuedAt,
        fileName: `${newRx.id.toLowerCase()}_digital_rx.pdf`,
        fileType: "application/pdf",
        notes: `${validMeds.map((m) => `${m.name} ${m.dosage} (${m.frequency}, ${m.duration})`).join("; ")}${newRx.notes ? ` — ${newRx.notes}` : ""}`,
        status: "Verified",
        createdAt: newRx.issuedAt,
      };
      localStorage.setItem("medpulse_demo_prescriptions", JSON.stringify([citizenEntry, ...(Array.isArray(citizenList) ? citizenList : [])]));
    } catch {
      // Ignore storage sync failure
    }

    pushRoleNotification({
      title: "New Digital Prescription Issued",
      message: `${newRx.id} for ${newRx.patientName}: ${newRx.diagnosis}`,
      type: "success",
      targetRole: "CITIZEN",
    });
    appendAuditLog("Doctor", "ISSUE_PRESCRIPTION", `${newRx.id} (${newRx.patientName})`);
    setModalOpen(false);
    setDiagnosis("");
    setNotes("");
    setMedicines([{ name: "", dosage: "", frequency: "Twice daily", duration: "5 days" }]);
    setToast(`Issued e-prescription ${newRx.id} for ${newRx.patientName}.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Digital Rx"
        title="Prescriptions"
        description="Create, sign, and manage digital prescriptions for your patients."
        actions={
          <button type="button" onClick={() => setModalOpen(true)} className="btn-primary">
            <Plus size={16} /> Issue Prescription
          </button>
        }
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      <div className="grid gap-4 md:grid-cols-2">
        {prescriptions.map((rx) => (
          <div key={rx.id} className="surface-card p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="rounded-xl bg-teal-50 p-2.5 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300">
                  <FileText size={18} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white">
                    {rx.patientName}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {rx.id} • Issued {rx.issuedAt}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                Verified Rx
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-teal-700 dark:text-teal-400">
              Dx: {rx.diagnosis}
            </p>

            <div className="mt-3 space-y-1.5">
              {rx.medicines.map((m, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800/60"
                >
                  <span className="font-semibold text-slate-800 dark:text-white">
                    {m.name} ({m.dosage})
                  </span>
                  <span className="text-slate-500">
                    {m.frequency} • {m.duration}
                  </span>
                </div>
              ))}
            </div>

            {rx.notes && (
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Note: {rx.notes}
              </p>
            )}
          </div>
        ))}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Issue Digital Prescription"
        size="lg"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-slate-500">
                Patient
              </label>
              <select
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="input-field"
              >
                {patients.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-slate-500">
                Diagnosis
              </label>
              <input
                type="text"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                placeholder="e.g., Acute Viral Fever"
                required
                className="input-field"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase text-slate-500">
                Medicines
              </label>
              <button
                type="button"
                onClick={addMedRow}
                className="text-xs font-semibold text-teal-600 hover:underline"
              >
                + Add Medicine
              </button>
            </div>

            {medicines.map((row, idx) => (
              <div key={idx} className="grid gap-2 sm:grid-cols-12">
                <input
                  placeholder="Medicine name"
                  value={row.name}
                  onChange={(e) => updateMedRow(idx, "name", e.target.value)}
                  required
                  className="input-field sm:col-span-4"
                />
                <input
                  placeholder="Dosage (e.g. 500mg)"
                  value={row.dosage}
                  onChange={(e) => updateMedRow(idx, "dosage", e.target.value)}
                  className="input-field sm:col-span-3"
                />
                <input
                  placeholder="Frequency"
                  value={row.frequency}
                  onChange={(e) => updateMedRow(idx, "frequency", e.target.value)}
                  className="input-field sm:col-span-2"
                />
                <input
                  placeholder="Duration"
                  value={row.duration}
                  onChange={(e) => updateMedRow(idx, "duration", e.target.value)}
                  className="input-field sm:col-span-2"
                />
                {medicines.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeMedRow(idx)}
                    className="flex items-center justify-center rounded-xl border border-slate-200 text-rose-500 hover:bg-rose-50 dark:border-slate-700"
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase text-slate-500">
              Instructions / Notes
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Take after meals, stay hydrated..."
              className="input-field resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Sign &amp; Issue Rx
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
