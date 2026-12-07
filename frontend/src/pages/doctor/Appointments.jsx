import { useCallback, useMemo, useState } from "react";
import { CalendarDays, Check, Clock, Video, X } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import EmptyState from "../../components/common/EmptyState";
import Toast from "../../components/common/Toast";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import { updateDoctorAppointment } from "../../services/workflowHub";
import { getDoctorAppointments } from "./doctorData";

const STATUS_STYLE = {
  CONFIRMED: "bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300",
  PENDING: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
  COMPLETED: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
  CANCELLED: "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300",
};

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState(getDoctorAppointments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [toast, setToast] = useState("");

  useWorkflowSync(
    useCallback(() => {
      setAppointments(getDoctorAppointments());
    }, [])
  );

  const filtered = useMemo(() => {
    return appointments.filter((apt) => {
      const q = search.toLowerCase();
      const matchesQ =
        apt.patientName.toLowerCase().includes(q) ||
        apt.reason.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "ALL" || apt.status === statusFilter;
      return matchesQ && matchesStatus;
    });
  }, [appointments, search, statusFilter]);

  const setStatus = (id, status) => {
    updateDoctorAppointment(id, status);
    setAppointments(getDoctorAppointments());
    setToast(`Appointment ${id} marked as ${status}. Patient has been notified.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Consultations"
        title="Appointments"
        description="Confirm, complete, or manage your upcoming clinic and video appointments."
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search patient or symptom..."
          className="sm:w-72"
        />

        <div className="flex flex-wrap gap-2">
          {["ALL", "PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                statusFilter === tab
                  ? "bg-teal-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="No appointments found"
          description="Try selecting a different status filter."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((apt) => (
            <div
              key={apt.id}
              className="surface-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {apt.patientName}
                  </h3>
                  <span className="text-xs text-slate-400">Age {apt.age}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      STATUS_STYLE[apt.status] || STATUS_STYLE.PENDING
                    }`}
                  >
                    {apt.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {apt.reason}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock size={13} /> {apt.date} at {apt.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <Video size={13} /> {apt.mode}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {apt.status === "PENDING" && (
                  <button
                    type="button"
                    onClick={() => setStatus(apt.id, "CONFIRMED")}
                    className="btn-primary px-3.5 py-2 text-xs"
                  >
                    <Check size={14} /> Confirm
                  </button>
                )}
                {(apt.status === "CONFIRMED" || apt.status === "PENDING") && (
                  <>
                    <button
                      type="button"
                      onClick={() => setStatus(apt.id, "COMPLETED")}
                      className="btn-secondary px-3.5 py-2 text-xs"
                    >
                      Complete
                    </button>
                    <button
                      type="button"
                      onClick={() => setStatus(apt.id, "CANCELLED")}
                      className="inline-flex items-center gap-1 rounded-xl border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:border-rose-900/60 dark:text-rose-400"
                    >
                      <X size={14} /> Cancel
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
