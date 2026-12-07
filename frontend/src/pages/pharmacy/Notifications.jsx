import RoleNotificationsPage from "../../components/notifications/RoleNotificationsPage";

const seed = [
  {
    id: "phm-n1",
    title: "New Citizen Medicine Request",
    message: "Aarav Sharma requested Paracetamol 500mg (x2) for delivery.",
    type: "info",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
  },
  {
    id: "phm-n2",
    title: "Low Stock Threshold Alert",
    message: "Ibuprofen 400mg dropped below 20 units in inventory.",
    type: "warning",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 110).toISOString(),
  },
];

export default function PharmacyNotifications() {
  return (
    <RoleNotificationsPage
      eyebrow="Pharmacy Alerts"
      title="Pharmacy Notifications"
      description="Monitor incoming customer requests, stock alerts, and transfer approvals."
      seedItems={seed}
    />
  );
}
