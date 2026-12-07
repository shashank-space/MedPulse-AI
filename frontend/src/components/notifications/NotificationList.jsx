import Notification from "../Notification";

function NotificationList({ items = [] }) {
  if (items.length === 0) {
    return <p className="text-sm text-slate-500">No notifications available.</p>;
  }
  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <Notification key={item.id || idx} {...item} />
      ))}
    </div>
  );
}

export default NotificationList;
