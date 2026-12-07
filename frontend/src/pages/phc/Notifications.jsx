
import { useEffect, useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  Package,
  Users,
  AlertTriangle,
  ArrowLeftRight,
  Info,
  Filter,
  CheckCircle2,
  Clock,
} from "lucide-react";

const STORAGE_KEY = "medpulse_phc_notifications";

const demoNotifications = [
  {
    id: 1,
    title: "Low medicine stock",
    message: "Paracetamol 500mg stock is running low. Please review the inventory.",
    type: "inventory",
    date: new Date().toISOString(),
    read: false,
  },
  {
    id: 2,
    title: "New medicine request",
    message: "A new medicine request has been received and requires your attention.",
    type: "request",
    date: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    read: false,
  },
  {
    id: 3,
    title: "Transfer request received",
    message: "A nearby PHC has requested a medicine stock transfer.",
    type: "transfer",
    date: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    read: true,
  },
  {
    id: 4,
    title: "Patient registration update",
    message: "New patient registration information has been added.",
    type: "patient",
    date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    read: true,
  },
  {
    id: 5,
    title: "Inventory reminder",
    message: "Please review medicines approaching their expiry dates.",
    type: "inventory",
    date: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    read: true,
  },
];

const filters = [
  { label: "All", value: "all" },
  { label: "Unread", value: "unread" },
  { label: "Inventory", value: "inventory" },
  { label: "Requests", value: "request" },
  { label: "Transfers", value: "transfer" },
  { label: "Patients", value: "patient" },
];

const typeConfig = {
  inventory: {
    icon: Package,
    color: "text-orange-600 bg-orange-50 dark:bg-orange-500/10 dark:text-orange-400",
    label: "Inventory",
  },
  request: {
    icon: Bell,
    color: "text-blue-600 bg-blue-50 dark:bg-blue-500/10 dark:text-blue-400",
    label: "Request",
  },
  transfer: {
    icon: ArrowLeftRight,
    color: "text-indigo-600 bg-indigo-50 dark:bg-indigo-500/10 dark:text-indigo-400",
    label: "Transfer",
  },
  patient: {
    icon: Users,
    color: "text-green-600 bg-green-50 dark:bg-green-500/10 dark:text-green-400",
    label: "Patient",
  },
  system: {
    icon: Info,
    color: "text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300",
    label: "System",
  },
};

function formatDate(dateString) {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return "Recently";

  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  if (hours < 24) return `${hours} hr ago`;
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;

  return date.toLocaleDateString();
}

export default function PHCNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);
        setNotifications(Array.isArray(parsed) ? parsed : demoNotifications);
      } else {
        setNotifications(demoNotifications);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(demoNotifications));
      }
    } catch {
      setNotifications(demoNotifications);
    }
  }, []);

  useEffect(() => {
    if (notifications.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
    }
  }, [notifications]);

  const unreadCount = notifications.filter((item) => !item.read).length;

  const filteredNotifications = notifications.filter((item) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "unread") return !item.read;
    return item.type === activeFilter;
  });

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to clear all notifications?")) {
      setNotifications([]);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              Notifications
            </h1>

            {unreadCount > 0 && (
              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                {unreadCount} unread
              </span>
            )}
          </div>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Stay updated with PHC activities, requests, and inventory alerts.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            <CheckCheck size={17} />
            Mark all read
          </button>

          <button
            onClick={clearAll}
            disabled={notifications.length === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900/50 dark:bg-gray-800 dark:text-red-400 dark:hover:bg-red-500/10"
          >
            <Trash2 size={17} />
            Clear all
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total notifications
              </p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                {notifications.length}
              </h2>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <Bell size={23} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Unread
              </p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                {unreadCount}
              </h2>
            </div>
            <div className="rounded-xl bg-orange-50 p-3 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400">
              <AlertTriangle size={23} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Read
              </p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                {notifications.length - unreadCount}
              </h2>
            </div>
            <div className="rounded-xl bg-green-50 p-3 text-green-600 dark:bg-green-500/10 dark:text-green-400">
              <CheckCircle2 size={23} />
            </div>
          </div>
        </div>
      </div>

      {/* Notification list */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="border-b border-gray-200 p-5 dark:border-gray-700">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-blue-600 dark:text-blue-400" />
            <h2 className="font-semibold text-gray-900 dark:text-white">
              Filter notifications
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                  activeFilter === filter.value
                    ? "bg-blue-600 text-white"
                    : "border border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                }`}
              >
                {filter.label}
                {filter.value === "unread" && unreadCount > 0 && (
                  <span className="ml-2 rounded-full bg-white/20 px-2 py-0.5 text-xs">
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div>
          {filteredNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
              <div className="mb-4 rounded-full bg-gray-100 p-5 dark:bg-gray-700">
                <Bell size={30} className="text-gray-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                No notifications found
              </h3>
              <p className="mt-1 max-w-sm text-sm text-gray-500 dark:text-gray-400">
                There are no notifications in this category right now.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredNotifications.map((notification) => {
                const config =
                  typeConfig[notification.type] || typeConfig.system;
                const Icon = config.icon;

                return (
                  <div
                    key={notification.id}
                    className={`flex flex-col gap-4 p-5 transition hover:bg-gray-50 sm:flex-row sm:items-start dark:hover:bg-gray-700/30 ${
                      !notification.read
                        ? "bg-blue-50/40 dark:bg-blue-500/5"
                        : ""
                    }`}
                  >
                    <div className={`shrink-0 rounded-xl p-3 ${config.color}`}>
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {notification.title}
                        </h3>

                        {!notification.read && (
                          <span className="h-2 w-2 rounded-full bg-blue-600" />
                        )}

                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${config.color}`}>
                          {config.label}
                        </span>
                      </div>

                      <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-300">
                        {notification.message}
                      </p>

                      <div className="mt-3 flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
                        <Clock size={13} />
                        {formatDate(notification.date)}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:justify-end">
                      {!notification.read && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          title="Mark as read"
                          className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-500/10"
                        >
                          <Check size={18} />
                        </button>
                      )}

                      <button
                        onClick={() => deleteNotification(notification.id)}
                        title="Delete notification"
                        className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <p className="text-xs text-gray-400 dark:text-gray-500">
        Demo notifications are stored locally in this browser. Live alerts will
        require backend notification integration.
      </p>
    </div>
  );
}
