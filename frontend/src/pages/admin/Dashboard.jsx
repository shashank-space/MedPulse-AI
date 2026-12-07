import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Brain,
  Building2,
  MapPin,
  Users,
  ArrowRight,
  Activity,
  Siren,
  PhoneCall,
} from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/StatCard";
import Chart from "../../components/Chart";
import Toast from "../../components/common/Toast";
import useAuth from "../../hooks/useAuth";
import useLanguage from "../../hooks/useLanguage";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import {
  getEmergencyAlerts,
  respondEmergencyAlert,
} from "../../services/workflowHub";
import {
  getAdminPharmacies,
  getAdminPhcs,
  getAdminShortages,
  getAdminUsers,
} from "./adminData";

const networkDemand = [
  { name: "Jul", value: 1420 },
  { name: "Aug", value: 1680 },
  { name: "Sep", value: 1910 },
  { name: "Oct", value: 1840 },
  { name: "Nov", value: 2150 },
  { name: "Dec", value: 2480 },
];

const roleDistribution = [
  { name: "Citizens", value: 1240 },
  { name: "Pharmacies", value: 86 },
  { name: "PHCs", value: 28 },
  { name: "Doctors", value: 64 },
  { name: "Delivery", value: 42 },
];

export default function AdminDashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [users, setUsers] = useState(getAdminUsers);
  const [pharmacies, setPharmacies] = useState(getAdminPharmacies);
  const [phcs] = useState(getAdminPhcs);
  const [shortages, setShortages] = useState(getAdminShortages);
  const [emergencies, setEmergencies] = useState(getEmergencyAlerts);
  const [toast, setToast] = useState("");

  useWorkflowSync(
    useCallback(() => {
      setUsers(getAdminUsers());
      setPharmacies(getAdminPharmacies());
      setShortages(getAdminShortages());
      setEmergencies(getEmergencyAlerts());
    }, [])
  );

  const openShortages = shortages.filter((s) => s.status === "OPEN");
  const openEmergencies = emergencies.filter((e) => e.status !== "CONNECTED");

  const handleRespondEmergency = (alertItem) => {
    respondEmergencyAlert(alertItem.id, user?.name || "Admin Desk", "ADMIN");
    setEmergencies(getEmergencyAlerts());
    setToast(`Emergency ${alertItem.id} acknowledged and connected.`);
  };

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow={t("adminPortal")}
        title={t("adminDashboardTitle")}
        description={t("adminDashboardDesc")}
        actions={
          <Link to="/admin/ai-insights" className="btn-primary">
            <Brain size={16} />
            {t("openAiInsights")}
          </Link>
        }
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      {openEmergencies.length > 0 && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50/90 p-5 dark:border-rose-800 dark:bg-rose-950/40">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
            <Siren size={18} className="animate-pulse" />
            Live Patient Emergency Escalations ({openEmergencies.length})
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {openEmergencies.map((emg) => (
              <div
                key={emg.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-rose-200 bg-white p-4 dark:border-rose-900 dark:bg-slate-900 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-display font-bold text-slate-900 dark:text-white">
                    {emg.patientName} • {emg.city}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                    {emg.description}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-rose-600">
                    <PhoneCall size={12} /> {emg.phone} • Target: {emg.target}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRespondEmergency(emg)}
                  className="shrink-0 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-rose-700"
                >
                  Respond &amp; Connect
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title={t("registeredNodes")}
          value={String(users.length)}
          change="+12.4% this month"
          icon={Users}
          color="teal"
        />
        <StatCard
          title={t("partnerPharmacies")}
          value={String(pharmacies.length)}
          subtitle={`${pharmacies.filter((p) => !p.verified).length} pending verification`}
          icon={MapPin}
          color="blue"
        />
        <StatCard
          title={t("activePhcs")}
          value={String(phcs.length)}
          change="94% operational"
          icon={Building2}
          color="green"
        />
        <StatCard
          title={t("openShortages")}
          value={String(openShortages.length).padStart(2, "0")}
          trend="down"
          change="Requires stock transfer"
          icon={AlertTriangle}
          color="red"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Chart
          title="Platform Medicine Searches & Fulfillments"
          subtitle="Monthly network demand trend"
          data={networkDemand}
          type="area"
          color="#0d9488"
        />
        <Chart
          title="Active Accounts by Role"
          subtitle="Verified ecosystem participants"
          data={roleDistribution}
          type="bar"
          color="#0284c7"
        />
      </div>

      <div className="surface-card p-6">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Activity size={18} className="text-teal-600" /> Critical Network Alerts
          </h2>
          <Link
            to="/admin/shortages"
            className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:underline dark:text-teal-400"
          >
            {t("viewAll")} <ArrowRight size={13} />
          </Link>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {shortages.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-100 p-4 dark:border-slate-800"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-900 dark:text-white">
                  {item.medicine}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                    item.severity === "CRITICAL"
                      ? "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300"
                      : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                  }`}
                >
                  {item.severity}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{item.location}</p>
              <p className="mt-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                Stock: {item.currentUnits} • Target: {item.recommendedUnits} units
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
