import { useCallback, useEffect, useState } from "react";
import notificationService from "../services/notificationService";

export default function useNotifications(enabled = true) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!enabled) return;
    setLoading(true);
    try {
      const data = await notificationService.getMyNotifications();
      setNotifications(Array.isArray(data) ? data : data?.notifications || []);
    } catch {
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const markAsRead = async (id) => {
    await notificationService.markAsRead(id);
    setNotifications((prev) =>
      prev.map((n) =>
        (n._id || n.id) === id ? { ...n, isRead: true, read: true, status: "READ" } : n
      )
    );
  };

  const markAllAsRead = async () => {
    await notificationService.markAllAsRead();
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, isRead: true, read: true, status: "READ" }))
    );
  };

  const deleteNotification = async (id) => {
    await notificationService.deleteNotification(id);
    setNotifications((prev) => prev.filter((n) => (n._id || n.id) !== id));
  };

  const unreadCount = notifications.filter(
    (item) => !item.isRead && !item.read && item.status !== "READ"
  ).length;

  return {
    notifications,
    unreadCount,
    loading,
    refresh,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  };
}
