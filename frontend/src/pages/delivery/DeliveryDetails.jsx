import { useCallback, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, MapPin, Package, Phone, ShieldCheck } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import Toast from "../../components/common/Toast";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import { updateDeliveryProgress } from "../../services/workflowHub";
import { getDeliveries } from "./deliveryData";

const STEPS = ["ASSIGNED", "PICKED_UP", "IN_TRANSIT", "DELIVERED"];

export default function DeliveryDetails() {
  const [searchParams] = useSearchParams();
  const idParam = searchParams.get("id");

  const [deliveries, setDeliveries] = useState(getDeliveries);
  const [otpInput, setOtpInput] = useState("");
  const [notes, setNotes] = useState("");
  const [toast, setToast] = useState("");

  useWorkflowSync(
    useCallback(() => {
      setDeliveries(getDeliveries());
    }, [])
  );

  const current =
    deliveries.find((d) => d.id === idParam) || deliveries[0];

  const currentStepIdx = STEPS.indexOf(current?.status || "ASSIGNED");

  const handleUpdate = (nextStatus) => {
    updateDeliveryProgress(current.id, nextStatus, notes);
    setDeliveries(getDeliveries());
    setToast(`Updated ${current.id} to ${nextStatus.replace("_", " ")}.`);
  };

  if (!current) {
    return (
      <div className="surface-card p-10 text-center">
        <p className="text-slate-500">No delivery selected.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Dispatch Details"
        title={`Delivery ${current.id}`}
        description={`Order Reference: ${current.orderRef} • ${current.distanceKm} km route`}
        actions={
          <Link to="/delivery/assigned-deliveries" className="btn-secondary">
            <ArrowLeft size={16} />
            Back to Queue
          </Link>
        }
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      {/* STEPPER */}
      <div className="surface-card p-6">
        <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-slate-500">
          Delivery Progress
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STEPS.map((step, idx) => {
            const done = idx <= currentStepIdx;
            return (
              <div
                key={step}
                className={`rounded-xl border p-3.5 text-center transition ${
                  done
                    ? "border-teal-300 bg-teal-50/70 text-teal-800 dark:border-teal-700 dark:bg-teal-950/50 dark:text-teal-200"
                    : "border-slate-200 bg-slate-50/50 text-slate-400 dark:border-slate-800 dark:bg-slate-800/30"
                }`}
              >
                <p className="text-xs font-bold">
                  {idx + 1}. {step.replace("_", " ")}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="surface-card space-y-4 p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Route &amp; Package Information
          </h2>

          <div className="rounded-xl bg-slate-50 p-4 text-sm dark:bg-slate-800/60">
            <p className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
              <Package size={16} className="text-teal-600" />
              Items
            </p>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              {current.medicineSummary}
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <div className="rounded-xl border border-slate-100 p-4 dark:border-slate-800">
              <p className="text-xs font-bold uppercase text-teal-600">Pickup Point</p>
              <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                {current.pickupName}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                <MapPin size={13} /> {current.pickupAddress}
              </p>
            </div>

            <div className="rounded-xl border border-slate-100 p-4 dark:border-slate-800">
              <p className="text-xs font-bold uppercase text-sky-600">Dropoff Recipient</p>
              <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                {current.dropoffName}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                <MapPin size={13} /> {current.dropoffAddress}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                <Phone size={13} /> {current.phone}
              </p>
            </div>
          </div>
        </div>

        <div className="surface-card space-y-4 p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Handover &amp; Verification
          </h2>

          <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-xs text-teal-800 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200">
            <p className="flex items-center gap-1.5 font-semibold">
              <ShieldCheck size={15} />
              Recipient Verification Code: <span className="font-mono text-sm">{current.otp}</span>
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
              Recipient OTP (Optional in demo)
            </label>
            <input
              type="text"
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              placeholder={`Enter ${current.otp}`}
              className="input-field"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
              Delivery Notes
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={current.notes || "Add handover notes..."}
              className="input-field resize-none"
            />
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {current.status !== "DELIVERED" ? (
              <>
                {current.status === "ASSIGNED" && (
                  <button
                    type="button"
                    onClick={() => handleUpdate("PICKED_UP")}
                    className="btn-primary"
                  >
                    Mark Picked Up
                  </button>
                )}
                {current.status === "PICKED_UP" && (
                  <button
                    type="button"
                    onClick={() => handleUpdate("IN_TRANSIT")}
                    className="btn-primary"
                  >
                    Mark In Transit
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleUpdate("DELIVERED")}
                  className="btn-primary"
                >
                  <CheckCircle2 size={16} />
                  Confirm Delivered
                </button>
              </>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <CheckCircle2 size={16} />
                Delivery Completed
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
