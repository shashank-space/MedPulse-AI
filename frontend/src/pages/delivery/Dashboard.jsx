import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Package,
  Truck,
  ArrowRight,
} from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/StatCard";
import Chart from "../../components/Chart";
import useAuth from "../../hooks/useAuth";
import useLanguage from "../../hooks/useLanguage";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import { updateDeliveryProgress } from "../../services/workflowHub";
import { getDeliveries } from "./deliveryData";

const weeklyData = [
  { name: "Mon", value: 9 },
  { name: "Tue", value: 12 },
  { name: "Wed", value: 8 },
  { name: "Thu", value: 15 },
  { name: "Fri", value: 14 },
  { name: "Sat", value: 18 },
  { name: "Sun", value: 11 },
];

export default function DeliveryDashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [deliveries, setDeliveries] = useState(getDeliveries);

  useWorkflowSync(
    useCallback(() => {
      setDeliveries(getDeliveries());
    }, [])
  );

  const active = deliveries.filter((d) => d.status !== "DELIVERED");
  const completed = deliveries.filter((d) => d.status === "DELIVERED");
  const totalKm = deliveries.reduce((sum, d) => sum + (d.distanceKm || 0), 0);

  const advanceStatus = (item) => {
    const nextMap = {
      ASSIGNED: "PICKED_UP",
      PICKED_UP: "IN_TRANSIT",
      IN_TRANSIT: "DELIVERED",
    };
    const next = nextMap[item.status] || "DELIVERED";
    updateDeliveryProgress(item.id, next);
    setDeliveries(getDeliveries());
  };

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow={t("deliveryPortal")}
        title={`${t("welcomeBack")}, ${user?.name || "Delivery Partner"}`}
        description={t("deliveryDashboardDesc")}
        actions={
          <Link to="/delivery/assigned-deliveries" className="btn-primary">
            {t("openDispatchQueue")}
            <ArrowRight size={16} />
          </Link>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title={t("activeDeliveries")}
          value={String(active.length).padStart(2, "0")}
          subtitle="Pending dropoffs"
          icon={Truck}
          color="teal"
        />
        <StatCard
          title={t("completedToday")}
          value={String(completed.length).padStart(2, "0")}
          change="+14% this week"
          icon={CheckCircle2}
          color="green"
        />
        <StatCard
          title={t("totalDistance")}
          value={`${totalKm.toFixed(1)} km`}
          subtitle="Assigned & completed"
          icon={Navigation}
          color="blue"
        />
        <StatCard
          title={t("avgDeliveryTime")}
          value="24 min"
          change="96% on-time rate"
          icon={Clock}
          color="orange"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Chart
            title="Weekly Delivery Volume"
            subtitle="Completed medicine & PHC supply trips"
            data={weeklyData}
            type="bar"
            color="#0d9488"
            height={280}
          />
        </div>

        <div className="surface-card p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Active Route Queue
            </h2>
            <Link
              to="/delivery/assigned-deliveries"
              className="text-xs font-semibold text-teal-600 hover:underline dark:text-teal-400"
            >
              View all
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {active.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                All assigned deliveries are completed!
              </p>
            ) : (
              active.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-100 p-4 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {item.id} • {item.dropoffName}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        item.priority === "URGENT"
                          ? "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                          : "bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300"
                      }`}
                    >
                      {item.status.replace("_", " ")}
                    </span>
                  </div>

                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin size={13} className="text-teal-600" />
                    {item.pickupName} → {item.dropoffAddress}
                  </p>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
                      <Package size={13} /> {item.distanceKm} km • ETA {item.eta}
                    </span>
                    <button
                      type="button"
                      onClick={() => advanceStatus(item)}
                      className="rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-700"
                    >
                      {item.status === "ASSIGNED"
                        ? "Mark Picked Up"
                        : item.status === "PICKED_UP"
                        ? "Start Transit"
                        : "Mark Delivered"}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
