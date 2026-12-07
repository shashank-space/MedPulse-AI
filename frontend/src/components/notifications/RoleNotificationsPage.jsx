import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  Clock,
  Info,
  AlertTriangle,
  CheckCircle2,
  Trash2,
} from "lucide-react";
import PageHeader from "../common/PageHeader";
import EmptyState from "../common/EmptyState";
import Button from "../Button";
import notificationService from "../../services/notificationService";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import { formatRelativeTime } from "../../utils/formatDate";

const typeConfig = {
  info: {
    icon: Info,
    style: "bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-300",
  },
  success: {
    icon: CheckCircle2,
    style: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  warning: {
    icon: AlertTriangle,
    style: "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300",
  },
};

export default function RoleNotificationsPage({
  eyebrow = "Notifications",
  title = "Notifications",
  description = "Stay updated on alerts, requests, and system activity.",
  seedItems = [],
}) {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);

  const loadNotifications = useCallback(() => {
    notificationService
      .getMyNotifications()
      .then((res) => {
        const list = Array.isArray(res) ? res : res?.notifications || [];
        setItems(list.length > 0 ? list : seedItems);
      })
      .catch(() => {
        setItems(seedItems);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [seedItems]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  useWorkflowSync(loadNotifications);

  const unreadCount = useMemo(
    () => items.filter((n) => !n.isRead && !n.read && n.status !== "READ").length,
    [items]
  );

  const filtered = useMemo(() => {
    if (filter === "UNREAD") {
      return items.filter((n) => !n.isRead && !n.read && n.status !== "READ");
    }
    return items;
  }, [items, filter]);

  const markRead = async (id) => {
    await notificationService.markAsRead(id).catch(() => {});
    setItems((prev) =>
      prev.map((n) =>
        (n._id || n.id) === id ? { ...n, isRead: true, read: true, status: "READ" } : n
      )
    );
  };

  const markAllRead = async () => {
    await notificationService.markAllAsRead().catch(() => {});
    setItems((prev) =>
      prev.map((n) => ({ ...n, isRead: true, read: true, status: "READ" }))
    );
  };

  const deleteItem = async (id) => {
    await notificationService.deleteNotification(id).catch(() => {});
    setItems((prev) => prev.filter((n) => (n._id || n.id) !== id));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        actions={
          unreadCount > 0 && (
            <Button variant="secondary" onClick={markAllRead}>
              <CheckCheck size={16} />
              Mark all read ({unreadCount})
            </Button>
          )
        }
      />

      <div className="flex items-center gap-2">
        {[
          { id: "ALL", label: `All (${items.length})` },
          { id: "UNREAD", label: `Unread (${unreadCount})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              filter === tab.id
                ? "bg-teal-600 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="surface-card p-10 text-center text-sm text-slate-500">
          Loading notifications...
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="You're all caught up"
          description="No notifications match the selected filter."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const id = item._id || item.id;
            const isRead = item.isRead || item.read || item.status === "READ";
            const cfg = typeConfig[item.type] || typeConfig.info;
            const Icon = cfg.icon;

            return (
              <div
                key={id}
                className={`surface-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between ${
                  !isRead ? "border-l-4 border-l-teal-500" : ""
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className={`rounded-xl p-2.5 ${cfg.style}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      {!isRead && (
                        <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold uppercase text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                          New
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {item.message || item.body}
                    </p>
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-slate-400">
                      <Clock size={12} />
                      {formatRelativeTime(item.createdAt || item.date)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  {!isRead && (
                    <button
                      type="button"
                      onClick={() => markRead(id)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-teal-600 hover:bg-teal-50 dark:border-slate-700 dark:text-teal-400 dark:hover:bg-slate-800"
                    >
                      <Check size={14} />
                      Mark read
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => deleteItem(id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:border-slate-700 dark:text-rose-400 dark:hover:bg-rose-950/30"
                  >
                    <Trash2 size={14} />
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
