import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  FileText,
  Users,
  Video,
  ArrowRight,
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
  getConnectionRequests,
  getDoctorAppointments,
  getDoctorPatients,
  getDoctorPrescriptions,
} from "./doctorData";

const consultTrend = [
  { name: "Mon", value: 11 },
  { name: "Tue", value: 14 },
  { name: "Wed", value: 9 },
  { name: "Thu", value: 16 },
  { name: "Fri", value: 13 },
  { name: "Sat", value: 8 },
];

export default function DoctorDashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [appointments, setAppointments] = useState(getDoctorAppointments);
  const [patients, setPatients] = useState(getDoctorPatients);
  const [requests, setRequests] = useState(getConnectionRequests);
  const [prescriptions, setPrescriptions] = useState(getDoctorPrescriptions);
  const [emergencies, setEmergencies] = useState(() =>
    getEmergencyAlerts().filter((a) => a.target === "DOCTOR" || a.target === "BOTH")
  );
  const [toast, setToast] = useState("");

  useWorkflowSync(
    useCallback(() => {
      setAppointments(getDoctorAppointments());
      setPatients(getDoctorPatients());
      setRequests(getConnectionRequests());
      setPrescriptions(getDoctorPrescriptions());
      setEmergencies(
        getEmergencyAlerts().filter((a) => a.target === "DOCTOR" || a.target === "BOTH")
      );
    }, [])
  );

  const pendingRequests = requests.filter((r) => r.status === "PENDING").length;
  const upcoming = appointments.filter(
    (a) => a.status !== "COMPLETED" && a.status !== "CANCELLED"
  );
  const openEmergencies = emergencies.filter((e) => e.status !== "CONNECTED");

  const handleRespondEmergency = (alertItem) => {
    respondEmergencyAlert(alertItem.id, user?.name || "Doctor", "DOCTOR");
    setEmergencies(
      getEmergencyAlerts().filter((a) => a.target === "DOCTOR" || a.target === "BOTH")
    );
    setToast(`Connected to emergency ${alertItem.id} (${alertItem.patientName}).`);
  };

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow={t("doctorPortal")}
        title={`${t("welcomeBack")}, ${user?.name || "Doctor"}`}
        description={t("doctorDashboardDesc")}
        actions={
          <Link to="/doctor/prescriptions" className="btn-primary">
            <FileText size={16} />
            {t("newPrescription")}
          </Link>
        }
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      {openEmergencies.length > 0 && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50/90 p-5 dark:border-rose-800 dark:bg-rose-950/40">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
            <Siren size={18} className="animate-pulse" />
            Incoming Patient Emergency Alerts ({openEmergencies.length})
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
                    <PhoneCall size={12} /> {emg.phone}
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
          title={t("activeAppointments")}
          value={String(upcoming.length).padStart(2, "0")}
          subtitle="Scheduled today & upcoming"
          icon={CalendarDays}
          color="teal"
        />
        <StatCard
          title={t("myPatients")}
          value={String(patients.length).padStart(2, "0")}
          change="+2 this week"
          icon={Users}
          color="blue"
        />
        <StatCard
          title={t("connectionRequests")}
          value={String(pendingRequests).padStart(2, "0")}
          subtitle="Awaiting approval"
          icon={ClipboardList}
          color="orange"
        />
        <StatCard
          title={t("prescriptionsIssued")}
          value={String(prescriptions.length).padStart(2, "0")}
          change="100% digital verified"
          icon={CheckCircle2}
          color="green"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Chart
            title="Weekly Consultation Volume"
            subtitle="In-clinic and video tele-consultations"
            data={consultTrend}
            type="area"
            color="#0d9488"
            height={280}
          />
        </div>

        <div className="surface-card p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Upcoming Schedule
            </h2>
            <Link
              to="/doctor/appointments"
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:underline dark:text-teal-400"
            >
              {t("viewAll")} <ArrowRight size={13} />
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {upcoming.slice(0, 4).map((apt) => (
              <div
                key={apt.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3.5 dark:border-slate-800"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900 dark:text-white">
                    {apt.patientName}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {apt.reason}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-teal-600 dark:text-teal-400">
                    <Video size={12} /> {apt.mode} • {apt.time}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
                  {apt.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
