import notificationService from "../services/notificationService";

const notificationApi = {
  getAll: () => notificationService.getNotifications(),
  getMine: () => notificationService.getMyNotifications(),
  markAsRead: (id) => notificationService.markAsRead(id),
  markAllAsRead: () => notificationService.markAllAsRead(),
  remove: (id) => notificationService.deleteNotification(id),
};

export default notificationApi;
