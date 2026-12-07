
import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  CalendarDays,
  Activity,
  Pill,
  AlertTriangle,
  ClipboardList,
  FileText,
  UserPlus,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Stethoscope,
  TrendingUp,
} from "lucide-react";

import useLanguage from "../../hooks/useLanguage";

const translations = {
  en: {
    title: "PHC Dashboard",
    welcome: "Welcome back",
    subtitle: "Here's what's happening at your Primary Health Centre today.",
    patients: "Registered Patients",
    consultations: "Today's Consultations",
    medicines: "Available Medicines",
    lowStock: "Low Stock Medicines",
    quickActions: "Quick Actions",
    managePatients: "Manage Patients",
    manageInventory: "Manage Inventory",
    viewReports: "View Reports",
    patientRecords: "Patient Records",
    recentActivity: "Recent Patient Activity",
    upcoming: "Today's Schedule",
    viewAll: "View all",
    patient: "Patient",
    service: "Service",
    time: "Time",
    status: "Status",
    completed: "Completed",
    waiting: "Waiting",
    inProgress: "In Progress",
    consultation: "Consultation",
    checkup: "General Checkup",
    vaccination: "Vaccination",
    followUp: "Follow-up",
    noActivity: "No recent activity available.",
    doctor: "Doctor",
    nurse: "Nurse",
    healthWorker: "Health Worker",
    demo: "Demo dashboard data. Live patient and inventory data will be connected later.",
    totalVisits: "Total Visits",
    thisMonth: "This month",
    today: "Today",
    attention: "Needs Attention",
    stockMessage: "Some medicines need restocking.",
    patientManagement: "Patient Management",
    inventoryManagement: "Inventory Management",
    reports: "PHC Reports",
    dailyOverview: "Daily Overview",
    consultationsDone: "Consultations completed",
    scheduled: "Scheduled",
  },
  hi: {
    title: "पीएचसी डैशबोर्ड",
    welcome: "वापसी पर स्वागत है",
    subtitle: "आज आपके प्राथमिक स्वास्थ्य केंद्र की गतिविधियों का विवरण।",
    patients: "पंजीकृत मरीज",
    consultations: "आज के परामर्श",
    medicines: "उपलब्ध दवाइयाँ",
    lowStock: "कम स्टॉक वाली दवाइयाँ",
    quickActions: "त्वरित कार्य",
    managePatients: "मरीज प्रबंधन",
    manageInventory: "इन्वेंटरी प्रबंधन",
    viewReports: "रिपोर्ट देखें",
    patientRecords: "मरीज के रिकॉर्ड",
    recentActivity: "हाल की मरीज गतिविधि",
    upcoming: "आज का शेड्यूल",
    viewAll: "सभी देखें",
    patient: "मरीज",
    service: "सेवा",
    time: "समय",
    status: "स्थिति",
    completed: "पूर्ण",
    waiting: "प्रतीक्षा में",
    inProgress: "प्रगति में",
    consultation: "परामर्श",
    checkup: "सामान्य जांच",
    vaccination: "टीकाकरण",
    followUp: "फॉलो-अप",
    noActivity: "कोई हाल की गतिविधि उपलब्ध नहीं है।",
    doctor: "डॉक्टर",
    nurse: "नर्स",
    healthWorker: "स्वास्थ्य कार्यकर्ता",
    demo: "डेमो डैशबोर्ड डेटा। मरीज और इन्वेंटरी का लाइव डेटा बाद में जोड़ा जाएगा।",
    totalVisits: "कुल विज़िट",
    thisMonth: "इस महीने",
    today: "आज",
    attention: "ध्यान देने की आवश्यकता",
    stockMessage: "कुछ दवाइयों का स्टॉक फिर से भरना आवश्यक है।",
    patientManagement: "मरीज प्रबंधन",
    inventoryManagement: "इन्वेंटरी प्रबंधन",
    reports: "पीएचसी रिपोर्ट",
    dailyOverview: "दैनिक विवरण",
    consultationsDone: "पूरे हुए परामर्श",
    scheduled: "निर्धारित",
  },
  ta: {
    title: "PHC டாஷ்போர்டு",
    welcome: "மீண்டும் வரவேற்கிறோம்",
    subtitle: "இன்று உங்கள் ஆரம்ப சுகாதார மையத்தின் செயல்பாடுகள்.",
    patients: "பதிவு செய்யப்பட்ட நோயாளிகள்",
    consultations: "இன்றைய ஆலோசனைகள்",
    medicines: "கிடைக்கும் மருந்துகள்",
    lowStock: "குறைந்த இருப்பு மருந்துகள்",
    quickActions: "விரைவு செயல்கள்",
    managePatients: "நோயாளிகளை நிர்வகி",
    manageInventory: "இருப்பை நிர்வகி",
    viewReports: "அறிக்கைகளைப் பார்க்க",
    patientRecords: "நோயாளர் பதிவுகள்",
    recentActivity: "சமீபத்திய நோயாளர் செயல்பாடு",
    upcoming: "இன்றைய அட்டவணை",
    viewAll: "அனைத்தையும் காண்க",
    patient: "நோயாளர்",
    service: "சேவை",
    time: "நேரம்",
    status: "நிலை",
    completed: "முடிந்தது",
    waiting: "காத்திருக்கிறது",
    inProgress: "நடைபெறுகிறது",
    consultation: "ஆலோசனை",
    checkup: "பொது பரிசோதனை",
    vaccination: "தடுப்பூசி",
    followUp: "தொடர் பரிசோதனை",
    noActivity: "சமீபத்திய செயல்பாடு இல்லை.",
    doctor: "மருத்துவர்",
    nurse: "செவிலியர்",
    healthWorker: "சுகாதார பணியாளர்",
    demo: "டெமோ டாஷ்போர்டு தரவு. நேரடி நோயாளர் மற்றும் இருப்புத் தரவு பின்னர் இணைக்கப்படும்.",
    totalVisits: "மொத்த வருகைகள்",
    thisMonth: "இந்த மாதம்",
    today: "இன்று",
    attention: "கவனம் தேவை",
    stockMessage: "சில மருந்துகளை மீண்டும் இருப்பில் சேர்க்க வேண்டும்.",
    patientManagement: "நோயாளர் மேலாண்மை",
    inventoryManagement: "இருப்பு மேலாண்மை",
    reports: "PHC அறிக்கைகள்",
    dailyOverview: "தினசரி கண்ணோட்டம்",
    consultationsDone: "முடிக்கப்பட்ட ஆலோசனைகள்",
    scheduled: "திட்டமிடப்பட்டது",
  },
};

const stats = [
  {
    key: "patients",
    value: "1,248",
    change: "+8.2%",
    icon: Users,
    color: "blue",
    trend: true,
  },
  {
    key: "consultations",
    value: "36",
    change: "Today",
    icon: Stethoscope,
    color: "violet",
  },
  {
    key: "medicines",
    value: "186",
    change: "Available",
    icon: Pill,
    color: "emerald",
  },
  {
    key: "lowStock",
    value: "12",
    change: "Attention",
    icon: AlertTriangle,
    color: "amber",
  },
];

const activities = [
  {
    id: 1,
    name: "Aarav Sharma",
    service: "consultation",
    time: "09:15 AM",
    status: "completed",
    initials: "AS",
  },
  {
    id: 2,
    name: "Priya Patel",
    service: "vaccination",
    time: "09:45 AM",
    status: "completed",
    initials: "PP",
  },
  {
    id: 3,
    name: "Rahul Verma",
    service: "checkup",
    time: "10:20 AM",
    status: "inProgress",
    initials: "RV",
  },
  {
    id: 4,
    name: "Ananya Singh",
    service: "followUp",
    time: "10:45 AM",
    status: "waiting",
    initials: "AS",
  },
];

const schedule = [
  {
    id: 1,
    name: "Aarav Sharma",
    service: "consultation",
    time: "11:00 AM",
    staff: "doctor",
    status: "scheduled",
  },
  {
    id: 2,
    name: "Priya Patel",
    service: "vaccination",
    time: "11:30 AM",
    staff: "nurse",
    status: "scheduled",
  },
  {
    id: 3,
    name: "Rahul Verma",
    service: "followUp",
    time: "12:00 PM",
    staff: "healthWorker",
    status: "scheduled",
  },
];

const colorStyles = {
  blue: {
    icon: "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400",
  },
  violet: {
    icon: "bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
  },
  emerald: {
    icon: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
  },
  amber: {
    icon: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
  },
};

function getUserName() {
  try {
    const session = JSON.parse(
      localStorage.getItem("medpulse_demo_session") || "null"
    );
    const user = JSON.parse(localStorage.getItem("user") || "null");

    return (
      session?.user?.name ||
      session?.name ||
      user?.name ||
      user?.fullName ||
      "PHC Staff"
    );
  } catch {
    return "PHC Staff";
  }
}

function StatusBadge({ status, t }) {
  const styles = {
    completed:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
    waiting:
      "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
    inProgress:
      "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] || styles.waiting
      }`}
    >
      {t[status]}
    </span>
  );
}

function Dashboard() {
  const { language } = useLanguage();

  const t = useMemo(
    () => translations[language] || translations.en,
    [language]
  );

  const userName = getUserName();

  const quickActions = [
    {
      title: t.managePatients,
      description: t.patientRecords,
      path: "/phc/patients",
      icon: Users,
      color: "blue",
    },
    {
      title: t.manageInventory,
      description: t.inventoryManagement,
      path: "/phc/inventory",
      icon: Pill,
      color: "emerald",
    },
    {
      title: t.viewReports,
      description: t.reports,
      path: "/phc/reports",
      icon: FileText,
      color: "violet",
    },
  ];

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 dark:bg-slate-950 sm:p-6 lg:p-8">
      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            {t.title}
          </p>

          <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            {t.welcome}, {userName}!
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {t.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <CalendarDays size={18} className="text-blue-500" />
          <span>
            {new Date().toLocaleDateString(
              language === "hi" ? "hi-IN" : language === "ta" ? "ta-IN" : "en-IN",
              { day: "numeric", month: "short", year: "numeric" }
            )}
          </span>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.key}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {t[item.key]}
                  </p>
                  <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
                    {item.value}
                  </h2>
                </div>

                <div
                  className={`rounded-xl p-3 ${colorStyles[item.color].icon}`}
                >
                  <Icon size={23} />
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                {item.trend && (
                  <TrendingUp size={14} className="text-emerald-500" />
                )}
                <span>{item.change}</span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Attention alert */}
      <section className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-500/20 dark:bg-amber-500/10 sm:flex-row sm:items-center">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
          <AlertTriangle size={22} />
        </div>

        <div className="flex-1">
          <h3 className="font-semibold text-amber-900 dark:text-amber-300">
            {t.attention}
          </h3>
          <p className="mt-1 text-sm text-amber-800 dark:text-amber-400">
            {t.stockMessage}
          </p>
        </div>

        <Link
          to="/phc/inventory"
          className="inline-flex items-center gap-2 text-sm font-semibold text-amber-800 hover:underline dark:text-amber-300"
        >
          {t.manageInventory}
          <ArrowUpRight size={16} />
        </Link>
      </section>

      {/* Quick actions */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {t.quickActions}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.path}
                to={action.path}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/50"
              >
                <div
                  className={`rounded-xl p-3 ${colorStyles[action.color].icon}`}
                >
                  <Icon size={24} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    {action.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {action.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={19}
                  className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Activity and schedule */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recent activity */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900 dark:text-white">
                {t.recentActivity}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.dailyOverview}
              </p>
            </div>

            <Link
              to="/phc/patients"
              className="text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              {t.viewAll}
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[550px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase text-slate-400 dark:border-slate-800">
                  <th className="pb-3 font-semibold">{t.patient}</th>
                  <th className="pb-3 font-semibold">{t.service}</th>
                  <th className="pb-3 font-semibold">{t.time}</th>
                  <th className="pb-3 font-semibold">{t.status}</th>
                </tr>
              </thead>

              <tbody>
                {activities.map((activity) => (
                  <tr
                    key={activity.id}
                    className="border-b border-slate-100 last:border-0 dark:border-slate-800"
                  >
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
                          {activity.initials}
                        </div>
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {activity.name}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 text-slate-600 dark:text-slate-400">
                      {t[activity.service]}
                    </td>

                    <td className="py-4 text-slate-500 dark:text-slate-400">
                      {activity.time}
                    </td>

                    <td className="py-4">
                      <StatusBadge status={activity.status} t={t} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Schedule */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900 dark:text-white">
                {t.upcoming}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.scheduled}
              </p>
            </div>

            <div className="rounded-lg bg-blue-50 p-2 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <Clock size={19} />
            </div>
          </div>

          <div className="space-y-4">
            {schedule.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0 dark:border-slate-800"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <CalendarDays size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {t[item.service]}
                  </p>
                  <p className="mt-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                    {item.time} · {t[item.staff]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
            <CheckCircle2 size={16} />
            {t.consultationsDone}: 24
          </div>
        </div>
      </section>

      {/* Monthly overview */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
              <Activity size={22} />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {t.totalVisits}
              </p>
              <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                864
              </h3>
            </div>
          </div>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            {t.thisMonth}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-sky-100 p-3 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400">
              <UserPlus size={22} />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {t.patients}
              </p>
              <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                1,248
              </h3>
            </div>
          </div>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            {t.thisMonth}
          </p>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
