import RoleNotificationsPage from "../../components/notifications/RoleNotificationsPage";

const seed = [
  {
    id: "adm-n1",
    title: "New Pharmacy Verification Pending",
    message: "GreenLife Chemists (Indore) submitted drug license MP-IND-7742 for review.",
    type: "info",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    id: "adm-n2",
    title: "Critical Shortage Detected",
    message: "Ashta Rural PHC reported 0 units of Azithromycin 500mg.",
    type: "warning",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
];

export default function AdminNotifications() {
  return (
    <RoleNotificationsPage
      eyebrow="System Alerts"
      title="Admin Notifications"
      description="Verification requests, critical stockouts, and network telemetry alerts."
      seedItems={seed}
    />
  );
}
