
import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  CalendarDays,
  Pill,
  Stethoscope,
  Info,
  Search,
  Filter,
  Clock,
  BellRing,
  CheckCircle2,
  X,
} from "lucide-react";

const STORAGE_KEY = "medpulse_citizen_notifications";

const initialNotifications = [
  {
    id: "NOT001",
    title: "Welcome to MedPulse AI",
    message:
      "Welcome! Explore healthcare services, find doctors, and manage your health information in one place.",
    type: "system",
    read: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "NOT002",
    title: "Medicine Reminder",
    message:
      "Remember to follow your prescribed medicine schedule.",
    type: "medicine",
    read: false,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "NOT003",
    title: "Find Your Doctor",
    message:
      "You can now explore doctors and connect with healthcare professionals through your dashboard.",
    type: "doctor",
    read: false,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "NOT004",
    title: "Health Awareness",
    message:
      "Regular health checkups can help you monitor your overall health.",
    type: "system",
    read: true,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
];

const filters = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "appointment", label: "Appointments" },
  { id: "medicine", label: "Medicines" },
  { id: "doctor", label: "Doctors" },
  { id: "system", label: "System" },
];

const typeDetails = {
  appointment: {
    label: "Appointment",
    icon: CalendarDays,
    color: "text-purple-600 dark:text-purple-400",
    background: "bg-purple-50 dark:bg-purple-900/20",
  },
  medicine: {
    label: "Medicine",
    icon: Pill,
    color: "text-blue-600 dark:text-blue-400",
    background: "bg-blue-50 dark:bg-blue-900/20",
  },
  doctor: {
    label: "Doctor",
    icon: Stethoscope,
    color: "text-green-600 dark:text-green-400",
    background: "bg-green-50 dark:bg-green-900/20",
  },
  system: {
    label: "System",
    icon: Info,
    color: "text-amber-600 dark:text-amber-400",
    background: "bg-amber-50 dark:bg-amber-900/20",
  },
};

export default function CitizenNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        const parsed = JSON.parse(stored);
        setNotifications(Array.isArray(parsed) ? parsed : initialNotifications);
      } else {
        setNotifications(initialNotifications);
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(initialNotifications)
        );
      }
    } catch (error) {
      console.error("Unable to load notifications:", error);
      setNotifications(initialNotifications);
    }
  }, []);

  const saveNotifications = (updated) => {
    setNotifications(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "unread" && !notification.read) ||
        notification.type === activeFilter;

      const matchesSearch = [
        notification.title,
        notification.message,
      ].some((value) =>
        value.toLowerCase().includes(search.toLowerCase())
      );

      return matchesFilter && matchesSearch;
    });
  }, [notifications, activeFilter, search]);

  const markAsRead = (id) => {
    const updated = notifications.map((notification) =>
      notification.id === id
        ? { ...notification, read: true }
        : notification
    );

    saveNotifications(updated);
  };

  const markAllAsRead = () => {
    const updated = notifications.map((notification) => ({
      ...notification,
      read: true,
    }));

    saveNotifications(updated);
  };

  const deleteNotification = (id) => {
    const updated = notifications.filter(
      (notification) => notification.id !== id
    );

    saveNotifications(updated);
  };

  const clearAll = () => {
    if (!window.confirm("Are you sure you want to clear all notifications?")) {
      return;
    }

    saveNotifications([]);
  };

  const formatTime = (date) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "Recently";

    return parsedDate.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
              <BellRing size={20} />
              <span className="text-sm font-semibold">
                Citizen Dashboard
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Notifications
            </h1>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Stay updated with your healthcare activities and reminders.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium"
            >
              <CheckCheck size={16} />
              Mark all as read
            </button>

            <button
              onClick={clearAll}
              disabled={notifications.length === 0}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium"
            >
              <Trash2 size={16} />
              Clear all
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Total Notifications
                </p>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  {notifications.length}
                </h2>
              </div>
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                <Bell size={22} />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Unread
                </p>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  {unreadCount}
                </h2>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
                <BellRing size={22} />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Read
                </p>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  {notifications.length - unreadCount}
                </h2>
              </div>
              <div className="p-3 rounded-xl bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                <CheckCircle2 size={22} />
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notifications..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <Filter size={17} className="text-gray-400 shrink-0" />

          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === filter.id
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              {filter.label}
              {filter.id === "unread" && unreadCount > 0 && (
                <span className="ml-2 text-xs">
                  ({unreadCount})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Notification List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Your Notifications
            </h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {filteredNotifications.length} found
            </span>
          </div>

          {filteredNotifications.length === 0 ? (
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                <Bell size={30} className="text-gray-400" />
              </div>

              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                No notifications found
              </h3>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                You're all caught up. New updates will appear here.
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => {
              const details =
                typeDetails[notification.type] || typeDetails.system;
              const Icon = details.icon;

              return (
                <div
                  key={notification.id}
                  className={`bg-white dark:bg-gray-900 border rounded-2xl p-4 sm:p-5 transition-colors ${
                    notification.read
                      ? "border-gray-200 dark:border-gray-800"
                      : "border-blue-200 dark:border-blue-900/70"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${details.background} ${details.color}`}
                    >
                      <Icon size={21} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-gray-900 dark:text-white">
                          {notification.title}
                        </h3>

                        {!notification.read && (
                          <span className="w-2 h-2 rounded-full bg-blue-600" />
                        )}

                        <span className={`text-xs px-2 py-1 rounded-lg ${details.background} ${details.color}`}>
                          {details.label}
                        </span>
                      </div>

                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">
                        {notification.message}
                      </p>

                      <div className="flex items-center gap-2 mt-3 text-xs text-gray-400">
                        <Clock size={13} />
                        {formatTime(notification.createdAt)}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 mt-4">
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="flex items-center gap-1.5 text-sm text-blue-600 dark:text-blue-400 hover:underline font-medium"
                          >
                            <Check size={15} />
                            Mark as read
                          </button>
                        )}

                        {notification.read && (
                          <span className="flex items-center gap-1.5 text-sm text-green-600 dark:text-green-400">
                            <CheckCircle2 size={15} />
                            Read
                          </span>
                        )}

                        <button
                          onClick={() =>
                            deleteNotification(notification.id)
                          }
                          className="flex items-center gap-1.5 text-sm text-red-600 dark:text-red-400 hover:underline font-medium"
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
