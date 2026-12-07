import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Package, Phone, Eye, CheckCircle2 } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import EmptyState from "../../components/common/EmptyState";
import Toast from "../../components/common/Toast";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import { updateDeliveryProgress } from "../../services/workflowHub";
import { getDeliveries } from "./deliveryData";

const STATUS_BADGES = {
  ASSIGNED: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  PICKED_UP: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
  IN_TRANSIT: "bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300",
  DELIVERED: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
};

export default function AssignedDeliveries() {
  const [deliveries, setDeliveries] = useState(getDeliveries);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ACTIVE");
  const [toast, setToast] = useState("");

  useWorkflowSync(
    useCallback(() => {
      setDeliveries(getDeliveries());
    }, [])
  );

  const filtered = useMemo(() => {
    return deliveries.filter((item) => {
      const matchesQuery = [
        item.id,
        item.orderRef,
        item.dropoffName,
        item.pickupName,
        item.medicineSummary,
      ].some((val) =>
        String(val || "").toLowerCase().includes(search.toLowerCase())
      );

      const matchesStatus =
        statusFilter === "ALL"
          ? true
          : statusFilter === "ACTIVE"
          ? item.status !== "DELIVERED"
          : item.status === statusFilter;

      return matchesQuery && matchesStatus;
    });
  }, [deliveries, search, statusFilter]);

  const updateStatus = (id, nextStatus) => {
    updateDeliveryProgress(id, nextStatus);
    setDeliveries(getDeliveries());
    setToast(`Delivery ${id} updated to ${nextStatus.replace("_", " ")}. Requester & pharmacy notified.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Logistics Queue"
        title="Assigned Deliveries"
        description="Manage medicine pickups, live transit updates, and verified patient dropoffs."
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by ID, patient, pharmacy, or medicine..."
          className="sm:w-80"
        />

        <div className="flex flex-wrap gap-2">
          {["ACTIVE", "ASSIGNED", "PICKED_UP", "IN_TRANSIT", "DELIVERED", "ALL"].map(
            (tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  statusFilter === tab
                    ? "bg-teal-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {tab.replace("_", " ")}
              </button>
            )
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No deliveries match your filter"
          description="Try switching status tabs or clearing your search query."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <div key={item.id} className="surface-card flex flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {item.id}
                      </span>
                      <span className="text-xs text-slate-400">({item.orderRef})</span>
                      {item.priority === "URGENT" && (
                        <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold uppercase text-rose-600 dark:bg-rose-950/60 dark:text-rose-300">
                          Urgent
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-teal-700 dark:text-teal-400">
                      {item.medicineSummary}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      STATUS_BADGES[item.status] || STATUS_BADGES.ASSIGNED
                    }`}
                  >
                    {item.status.replace("_", " ")}
                  </span>
                </div>

                <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                  <p className="flex items-start gap-2">
                    <MapPin size={14} className="mt-0.5 shrink-0 text-teal-600" />
                    <span>
                      <strong>Pickup:</strong> {item.pickupName} ({item.pickupAddress})
                    </span>
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin size={14} className="mt-0.5 shrink-0 text-sky-600" />
                    <span>
                      <strong>Dropoff:</strong> {item.dropoffName} ({item.dropoffAddress})
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone size={14} className="shrink-0 text-slate-400" />
                    <span>{item.phone} • {item.distanceKm} km</span>
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                <Link
                  to={`/delivery/delivery-details?id=${item.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-teal-600 dark:text-slate-300"
                >
                  <Eye size={14} />
                  View Details
                </Link>

                <div className="flex gap-2">
                  {item.status === "ASSIGNED" && (
                    <button
                      type="button"
                      onClick={() => updateStatus(item.id, "PICKED_UP")}
                      className="btn-primary px-3.5 py-1.5 text-xs"
                    >
                      Confirm Pickup
                    </button>
                  )}
                  {item.status === "PICKED_UP" && (
                    <button
                      type="button"
                      onClick={() => updateStatus(item.id, "IN_TRANSIT")}
                      className="btn-primary px-3.5 py-1.5 text-xs"
                    >
                      Start Transit
                    </button>
                  )}
                  {item.status === "IN_TRANSIT" && (
                    <button
                      type="button"
                      onClick={() => updateStatus(item.id, "DELIVERED")}
                      className="btn-primary px-3.5 py-1.5 text-xs"
                    >
                      <CheckCircle2 size={14} />
                      Complete Delivery
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
