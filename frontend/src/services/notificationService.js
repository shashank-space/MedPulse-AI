import api, { executeWithFallback } from "./api";
import { STORAGE_KEYS } from "../utils/constants";
import { getStorageItem, setStorageItem } from "../utils/storage";

function getCurrentRole() {
  try {
    const session = JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION) || "null");
    if (session?.user?.role) return String(session.user.role).toUpperCase();
    const user = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || "null");
    return user?.role ? String(user.role).toUpperCase() : "ALL";
  } catch {
    return "ALL";
  }
}

function getAllLocalNotifications() {
  const stored = getStorageItem(STORAGE_KEYS.NOTIFICATIONS, null);
  return Array.isArray(stored) ? stored : [];
}

function filterByRole(list) {
  const role = getCurrentRole();
  return list.filter(
    (item) =>
      !item.targetRole ||
      item.targetRole === "ALL" ||
      item.targetRole === role ||
      role === "ADMIN"
  );
}

const notificationService = {
  getNotifications: async () =>
    executeWithFallback(
      () => api.get("/notifications"),
      () => filterByRole(getAllLocalNotifications())
    ),

  getMyNotifications: async () =>
    executeWithFallback(
      () => api.get("/notifications/me"),
      () => filterByRole(getAllLocalNotifications())
    ),

  markAsRead: async (notificationId) =>
    executeWithFallback(
      () => api.patch(`/notifications/${notificationId}/read`),
      () => {
        const updated = getAllLocalNotifications().map((item) =>
          (item._id || item.id) === notificationId
            ? { ...item, isRead: true, read: true, status: "READ" }
            : item
        );
        setStorageItem(STORAGE_KEYS.NOTIFICATIONS, updated);
        return { success: true };
      }
    ),

  markAllAsRead: async () =>
    executeWithFallback(
      () => api.patch("/notifications/read-all"),
      () => {
        const role = getCurrentRole();
        const updated = getAllLocalNotifications().map((item) =>
          !item.targetRole || item.targetRole === "ALL" || item.targetRole === role || role === "ADMIN"
            ? { ...item, isRead: true, read: true, status: "READ" }
            : item
        );
        setStorageItem(STORAGE_KEYS.NOTIFICATIONS, updated);
        return { success: true };
      }
    ),

  deleteNotification: async (notificationId) =>
    executeWithFallback(
      () => api.delete(`/notifications/${notificationId}`),
      () => {
        const updated = getAllLocalNotifications().filter(
          (item) => (item._id || item.id) !== notificationId
        );
        setStorageItem(STORAGE_KEYS.NOTIFICATIONS, updated);
        return { success: true };
      }
    ),
};

export default notificationService;
