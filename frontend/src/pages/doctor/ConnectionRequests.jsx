import { useCallback, useState } from "react";
import { Check, UserCheck, UserPlus, X } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import EmptyState from "../../components/common/EmptyState";
import Toast from "../../components/common/Toast";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import { formatRelativeTime } from "../../utils/formatDate";
import { respondDoctorConnection } from "../../services/workflowHub";
import { getConnectionRequests } from "./doctorData";

export default function ConnectionRequests() {
  const [requests, setRequests] = useState(getConnectionRequests);
  const [toast, setToast] = useState("");

  useWorkflowSync(
    useCallback(() => {
      setRequests(getConnectionRequests());
    }, [])
  );

  const handleAction = (req, decision) => {
    respondDoctorConnection(req.id, decision);
    setRequests(getConnectionRequests());
    setToast(
      decision === "APPROVED"
        ? `Approved connection with ${req.patientName}. Patient notified & added to My Patients.`
        : `Declined connection request from ${req.patientName}.`
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Patient Network"
        title="Connection Requests"
        description="Accept or decline citizens requesting to connect with your clinical practice."
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      {requests.length === 0 ? (
        <EmptyState
          icon={UserPlus}
          title="No connection requests"
          description="New patient connection requests will appear here."
        />
      ) : (
        <div className="space-y-3">
          {requests.map((req) => (
            <div
              key={req.id}
              className="surface-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {req.patientName}
                  </h3>
                  <span className="text-xs text-slate-400">
                    Age {req.age} • {req.city}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {req.note}
                </p>
                <p className="mt-1.5 text-xs text-slate-400">
                  Requested {formatRelativeTime(req.requestedAt)}
                </p>
              </div>

              {req.status === "PENDING" ? (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleAction(req, "APPROVED")}
                    className="btn-primary px-4 py-2 text-xs"
                  >
                    <Check size={14} /> Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction(req, "DECLINED")}
                    className="btn-secondary px-4 py-2 text-xs text-rose-600"
                  >
                    <X size={14} /> Decline
                  </button>
                </div>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  <UserCheck size={14} /> {req.status}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
