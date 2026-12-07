import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Activity, ArrowLeft, Pill, Save } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import Toast from "../../components/common/Toast";
import { getDoctorPatients } from "./doctorData";

export default function PatientDetails() {
  const [searchParams] = useSearchParams();
  const idParam = searchParams.get("id");
  const patients = getDoctorPatients();
  const patient = patients.find((p) => p.id === idParam) || patients[0];

  const [note, setNote] = useState("");
  const [notesLog, setNotesLog] = useState([
    "Patient advised to monitor symptoms and maintain hydration.",
  ]);
  const [toast, setToast] = useState("");

  const addNote = (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    setNotesLog((prev) => [note.trim(), ...prev]);
    setNote("");
    setToast("Clinical note saved to chart.");
  };

  if (!patient) return null;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Patient Clinical Chart"
        title={patient.name}
        description={`${patient.age} yrs • ${patient.gender} • Blood Group ${patient.bloodGroup} • ${patient.city}`}
        actions={
          <Link to="/doctor/my-patients" className="btn-secondary">
            <ArrowLeft size={16} /> Back to Patients
          </Link>
        }
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      <div className="grid gap-5 sm:grid-cols-3">
        <div className="surface-card p-5">
          <p className="text-xs font-semibold uppercase text-slate-400">Blood Pressure</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
            {patient.vitals?.bp || "—"}
          </p>
        </div>
        <div className="surface-card p-5">
          <p className="text-xs font-semibold uppercase text-slate-400">Heart Rate</p>
          <p className="mt-2 font-display text-2xl font-bold text-teal-600 dark:text-teal-400">
            {patient.vitals?.pulse || "—"}
          </p>
        </div>
        <div className="surface-card p-5">
          <p className="text-xs font-semibold uppercase text-slate-400">Temperature</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
            {patient.vitals?.temp || "—"}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="surface-card space-y-4 p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Pill size={18} className="text-teal-600" /> Medications &amp; Allergies
          </h2>
          <div>
            <p className="text-xs font-semibold uppercase text-slate-400">Primary Condition</p>
            <p className="mt-1 font-medium text-slate-800 dark:text-slate-200">
              {patient.condition}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase text-slate-400">Known Allergies</p>
            <p className="mt-1 font-medium text-rose-600 dark:text-rose-400">
              {patient.allergies}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase text-slate-400">Active Medications</p>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {(patient.activeMeds || []).length === 0 ? (
                <li>No active medications recorded.</li>
              ) : (
                patient.activeMeds.map((m) => (
                  <li key={m} className="rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800">
                    {m}
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>

        <div className="surface-card space-y-4 p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Activity size={18} className="text-teal-600" /> Clinical Notes
          </h2>

          <form onSubmit={addNote} className="space-y-3">
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add observation or follow-up plan..."
              className="input-field resize-none"
            />
            <button type="submit" className="btn-primary">
              <Save size={15} /> Save Note
            </button>
          </form>

          <div className="space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            {notesLog.map((entry, idx) => (
              <p
                key={idx}
                className="rounded-xl bg-slate-50 p-3 text-sm text-slate-600 dark:bg-slate-800/60 dark:text-slate-300"
              >
                {entry}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
