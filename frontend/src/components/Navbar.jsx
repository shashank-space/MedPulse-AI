import { useCallback, useEffect, useState, useRef } from "react";
import {
  Bell,
  Menu,
  LogOut,
  Check,
  CheckCheck,
  Trash2,
  Clock,
  ExternalLink,
  HeartPulse,
  RefreshCw,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";
import useLanguage from "../hooks/useLanguage";
import useWorkflowSync from "../hooks/useWorkflowSync";
import notificationService from "../services/notificationService";
import { getRoleMeta } from "../utils/permissions";
import { formatRelativeTime } from "../utils/formatDate";
import ThemeToggle from "./common/ThemeToggle";
import LanguageSwitcher from "./common/LanguageSwitcher";

const profileRoutes = {
  CITIZEN: "/citizen/profile",
  PHARMACY: "/pharmacy/profile",
  PHC: "/phc/profile",
  DELIVERY: "/delivery/profile",
  DOCTOR: "/doctor/profile",
  ADMIN: "/admin/profile",
};

const notificationRoutes = {
  CITIZEN: "/citizen/notifications",
  PHARMACY: "/pharmacy/notifications",
  PHC: "/phc/notifications",
  DELIVERY: "/delivery/notifications",
  DOCTOR: "/doctor/notifications",
  ADMIN: "/admin/notifications",
};

function getNotificationList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.notifications)) return data.notifications;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  const navigate = useNavigate();
  const notificationRef = useRef(null);

  const [displayUser, setDisplayUser] = useState(user);
  const [notifications, setNotifications] = useState([]);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notificationLoading, setNotificationLoading] = useState(false);

  const role = displayUser?.role?.toUpperCase();
  const roleMeta = getRoleMeta(role);

  const profilePath = profileRoutes[role];
  const notificationPath = notificationRoutes[role];

  const unreadCount = notifications.filter(
    (item) => !item.isRead && !item.read && item.status !== "READ"
  ).length;

  useEffect(() => {
    setDisplayUser(user);
  }, [user]);

  useEffect(() => {
    const refreshProfile = () => {
      try {
        const session = JSON.parse(
          localStorage.getItem("medpulse_demo_session") || "null"
        );
        if (session?.user) {
          setDisplayUser(session.user);
        }
      } catch (error) {
        console.error("Unable to refresh profile:", error);
      }
    };

    window.addEventListener("medpulse-profile-updated", refreshProfile);
    return () => {
      window.removeEventListener("medpulse-profile-updated", refreshProfile);
    };
  }, []);

  const fetchNotifications = useCallback(async () => {
    if (!user) return;
    try {
      setNotificationLoading(true);
      const response = await notificationService.getMyNotifications();
      setNotifications(getNotificationList(response));
    } catch (error) {
      console.error("Unable to fetch notifications:", error);
    } finally {
      setNotificationLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchNotifications();
    } else {
      setNotifications([]);
    }
  }, [user, fetchNotifications]);

  useWorkflowSync(
    useCallback(() => {
      if (user) fetchNotifications();
    }, [user, fetchNotifications])
  );

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const handleMarkAsRead = async (notification) => {
    const id = notification._id || notification.id;
    try {
      await notificationService.markAsRead(id);
      setNotifications((previous) =>
        previous.map((item) =>
          (item._id || item.id) === id
            ? { ...item, isRead: true, read: true, status: "READ" }
            : item
        )
      );
    } catch (error) {
      console.error("Unable to mark notification as read:", error);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await notificationService.markAllAsRead();
      setNotifications((previous) =>
        previous.map((item) => ({
          ...item,
          isRead: true,
          read: true,
          status: "READ",
        }))
      );
    } catch (error) {
      console.error("Unable to mark all as read:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await notificationService.deleteNotification(id);
      setNotifications((previous) =>
        previous.filter((item) => (item._id || item.id) !== id)
      );
    } catch (error) {
      console.error("Unable to delete notification:", error);
    }
  };

  const handleViewAll = () => {
    setNotificationOpen(false);
    if (notificationPath) {
      navigate(notificationPath);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const handleProfileClick = () => {
    if (profilePath) {
      navigate(profilePath);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/85">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        {/* LEFT SECTION */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
            title={t("dashboard")}
            aria-label={t("dashboard")}
          >
            <Menu size={21} />
          </button>

          <Link to="/" className="flex items-center gap-2.5 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 text-white shadow-sm">
              <HeartPulse size={17} />
            </div>
            <span className="font-display text-lg font-bold text-slate-900 dark:text-white">
              MedPulse <span className="text-teal-600 dark:text-teal-400">AI</span>
            </span>
          </Link>

          <div className="hidden items-center gap-2.5 lg:flex">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${roleMeta.badgeClass}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {roleMeta.label} Workspace
            </span>
            {displayUser?.location?.city && (
              <span className="text-xs text-slate-500 dark:text-slate-400">
                • {displayUser.location.city}, {displayUser.location.state}
              </span>
            )}
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-2 md:gap-3">
          <LanguageSwitcher />
          <ThemeToggle />

          {/* NOTIFICATIONS */}
          <div className="relative" ref={notificationRef}>
            <button
              type="button"
              onClick={() => {
                const nextOpen = !notificationOpen;
                setNotificationOpen(nextOpen);
                if (nextOpen) fetchNotifications();
              }}
              className="relative rounded-xl border border-slate-200/80 bg-white p-2 text-slate-600 transition hover:bg-slate-100 hover:text-teal-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              title={t("notifications")}
              aria-label={t("notifications")}
              aria-expanded={notificationOpen}
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>

            {notificationOpen && (
              <div className="absolute right-0 top-12 z-50 w-[min(370px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between border-b border-slate-100 p-4 dark:border-slate-800">
                  <div>
                    <h3 className="font-display font-semibold text-slate-900 dark:text-white">
                      Notifications
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {unreadCount} unread updates
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={handleMarkAllRead}
                        className="rounded-lg p-1.5 text-xs font-medium text-teal-600 hover:bg-teal-50 dark:text-teal-400 dark:hover:bg-slate-800"
                        title="Mark all as read"
                      >
                        <CheckCheck size={16} />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={fetchNotifications}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                      title="Refresh notifications"
                    >
                      <RefreshCw size={15} />
                    </button>
                  </div>
                </div>

                <div className="max-h-96 overflow-y-auto">
                  {notificationLoading ? (
                    <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                      Loading notifications...
                    </div>
                  ) : notifications.length === 0 ? (
                    <div className="flex flex-col items-center p-8 text-center">
                      <Bell size={28} className="mb-3 text-slate-300 dark:text-slate-600" />
                      <p className="font-medium text-slate-700 dark:text-white">
                        No notifications
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        You're all caught up!
                      </p>
                    </div>
                  ) : (
                    notifications.slice(0, 5).map((notification) => {
                      const id = notification._id || notification.id;
                      const isRead =
                        notification.isRead ||
                        notification.read ||
                        notification.status === "READ";

                      return (
                        <div
                          key={id}
                          className={`flex gap-3 border-b border-slate-100 p-4 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50 ${
                            !isRead ? "bg-teal-50/40 dark:bg-teal-950/20" : ""
                          }`}
                        >
                          <div
                            className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                              !isRead ? "bg-teal-500" : "bg-slate-300 dark:bg-slate-600"
                            }`}
                          />

                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                              {notification.title || "Notification"}
                            </p>

                            <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">
                              {notification.message || notification.body || ""}
                            </p>

                            <div className="mt-2 flex items-center gap-1 text-[11px] text-slate-400">
                              <Clock size={11} />
                              {formatRelativeTime(
                                notification.createdAt || notification.date
                              )}
                            </div>

                            <div className="mt-2 flex items-center gap-3">
                              {!isRead && (
                                <button
                                  type="button"
                                  onClick={() => handleMarkAsRead(notification)}
                                  className="flex items-center gap-1 text-xs font-medium text-teal-600 hover:text-teal-700 dark:text-teal-400"
                                >
                                  <Check size={13} />
                                  Mark read
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => handleDelete(id)}
                                className="flex items-center gap-1 text-xs font-medium text-rose-500 hover:text-rose-600"
                              >
                                <Trash2 size={13} />
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleViewAll}
                  className="flex w-full items-center justify-center gap-2 border-t border-slate-100 p-3 text-sm font-semibold text-teal-600 transition hover:bg-teal-50 dark:border-slate-800 dark:text-teal-400 dark:hover:bg-slate-800"
                >
                  View All Notifications
                  <ExternalLink size={15} />
                </button>
              </div>
            )}
          </div>

          {/* USER PROFILE */}
          <button
            type="button"
            onClick={handleProfileClick}
            disabled={!profilePath}
            title={t("profile")}
            aria-label={t("profile")}
            className="flex items-center gap-2.5 rounded-xl border border-transparent py-1 pl-2 pr-2 text-left transition hover:border-slate-200 hover:bg-slate-50 disabled:cursor-default dark:hover:border-slate-700 dark:hover:bg-slate-800"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 font-display text-sm font-bold text-white shadow-sm">
              {displayUser?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="hidden md:block">
              <p className="max-w-44 truncate text-sm font-semibold text-slate-800 dark:text-white">
                {displayUser?.name || "User"}
              </p>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {roleMeta.label}
              </p>
            </div>
          </button>

          {/* LOGOUT */}
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-xl border border-slate-200/80 bg-white p-2 text-rose-600 transition hover:border-rose-200 hover:bg-rose-50 dark:border-slate-700 dark:bg-slate-800 dark:text-rose-400 dark:hover:bg-rose-950/40"
            title={t("logout")}
            aria-label={t("logout")}
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
