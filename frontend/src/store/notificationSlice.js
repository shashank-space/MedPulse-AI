export const initialNotificationState = {
  items: [],
  unreadCount: 0,
};

export function notificationReducer(state = initialNotificationState, action) {
  switch (action.type) {
    case "notifications/set":
      return {
        items: action.payload,
        unreadCount: action.payload.filter((i) => !i.isRead).length,
      };
    default:
      return state;
  }
}
