
import {
  Activity,
  Bell,
  CalendarDays,
  HeartPulse,
  MapPin,
  Package,
  Search,
  ArrowRight,
  Clock,
  Pill,
} from "lucide-react";
import { Link } from "react-router-dom";
import useLanguage from "../../hooks/useLanguage";

const stats = [
  {
    titleKey: "savedMedicines",
    value: "08",
    descriptionKey: "medicinesInList",
    icon: Pill,
    color: "blue",
  },
  {
    titleKey: "prescriptions",
    value: "03",
    descriptionKey: "uploadedPrescriptions",
    icon: Package,
    color: "green",
  },
  {
    titleKey: "reminders",
    value: "02",
    descriptionKey: "upcomingReminders",
    icon: Bell,
    color: "orange",
  },
  {
    titleKey: "nearbyPharmacies",
    value: "12",
    descriptionKey: "availableInArea",
    icon: MapPin,
    color: "purple",
  },
];

const activities = [
  {
    titleKey: "prescriptionUploaded",
    detailKey: "prescriptionUploadedDetail",
    timeKey: "today",
    icon: Package,
  },
  {
    titleKey: "medicineReminder",
    detailKey: "medicineReminderDetail",
    timeKey: "yesterday",
    icon: Bell,
  },
  {
    titleKey: "medicineSearched",
    detailKey: "medicineSearchedDetail",
    timeKey: "twoDaysAgo",
    icon: Search,
  },
];

const reminders = [
  {
    medicine: "Paracetamol",
    dosage: "500 mg",
    time: "09:00 AM",
  },
  {
    medicine: "Vitamin C",
    dosage: "One tablet",
    time: "08:00 PM",
  },
];

const quickActions = [
  {
    titleKey: "searchMedicines",
    descriptionKey: "searchMedicinesDescription",
    icon: Search,
    link: "/citizen/medicine-search",
  },
  {
    titleKey: "findPharmacies",
    descriptionKey: "findPharmaciesDescription",
    icon: MapPin,
    link: "/citizen/pharmacies",
  },
  {
    titleKey: "myPrescriptions",
    descriptionKey: "myPrescriptionsDescription",
    icon: Package,
    link: "/citizen/prescriptions",
  },
  {
    titleKey: "medicineReminders",
    descriptionKey: "medicineRemindersDescription",
    icon: CalendarDays,
    link: "/citizen/reminders",
  },
];

const colorClasses = {
  blue: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300",
  green: "bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300",
  orange: "bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300",
  purple: "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-300",
};

function getLoggedInUser() {
  try {
    const session = JSON.parse(
      localStorage.getItem("medpulse_demo_session") || "null"
    );

    if (session?.user) return session.user;

    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

function Dashboard() {
  const { t } = useLanguage();
  const user = getLoggedInUser();
  const userName = user?.name || user?.fullName || "Citizen";

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <section>
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
          {t("citizenPortal")}
        </p>

        <h1 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
          {t("welcomeBack")}, {userName}!
        </h1>

        <p className="mt-2 text-gray-600 dark:text-gray-400">
          {t("citizenDashboardDescription")}
        </p>
      </section>

      {/* Health overview */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.titleKey}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {t(stat.titleKey)}
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${colorClasses[stat.color]}`}>
                  <Icon size={24} />
                </div>
              </div>

              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                {t(stat.descriptionKey)}
              </p>
            </div>
          );
        })}
      </section>

      {/* Quick actions */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {t("quickActions")}
          </h2>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {t("frequentlyUsedServices")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.titleKey}
                to={action.link}
                className="group rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:border-blue-600"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300">
                    <Icon size={23} />
                  </div>

                  <ArrowRight
                    size={19}
                    className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </div>

                <h3 className="mt-4 font-semibold text-gray-900 dark:text-white">
                  {t(action.titleKey)}
                </h3>

                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  {t(action.descriptionKey)}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Activity and reminders */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">
                {t("recentActivity")}
              </h2>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {t("latestActivities")}
              </p>
            </div>

            <Activity className="text-blue-600" size={22} />
          </div>

          <div className="space-y-5">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <div key={activity.titleKey} className="flex gap-3">
                  <div className="h-fit rounded-lg bg-blue-100 p-2 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300">
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap justify-between gap-2">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                        {t(activity.titleKey)}
                      </h3>

                      <span className="text-xs text-gray-400">
                        {t(activity.timeKey)}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {t(activity.detailKey)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">
                {t("upcomingReminders")}
              </h2>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {t("yourMedicineSchedule")}
              </p>
            </div>

            <Clock className="text-orange-500" size={22} />
          </div>

          <div className="space-y-4">
            {reminders.map((reminder) => (
              <div
                key={reminder.medicine}
                className="flex items-center justify-between gap-3 rounded-xl bg-gray-50 p-4 dark:bg-gray-700/50"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-green-100 p-2 text-green-600 dark:bg-green-900/40 dark:text-green-300">
                    <HeartPulse size={20} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                      {reminder.medicine}
                    </h3>

                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {reminder.dosage}
                    </p>
                  </div>
                </div>

                <span className="whitespace-nowrap text-sm font-medium text-blue-600 dark:text-blue-400">
                  {reminder.time}
                </span>
              </div>
            ))}
          </div>

          <Link
            to="/citizen/reminders"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700 dark:text-teal-400"
          >
            {t("viewAllReminders")} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
