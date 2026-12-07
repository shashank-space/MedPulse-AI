import RoleNotificationsPage from "../../components/notifications/RoleNotificationsPage";

const seed = [
  {
    id: "del-n1",
    title: "Urgent Dispatch Assigned",
    message: "DEL-1041 requires immediate pickup from MedCare Apollo Pharmacy.",
    type: "warning",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
  },
  {
    id: "del-n2",
    title: "PHC Bulk Transfer Cleared",
    message: "Sehore District PHC confirmed receipt readiness for TRF-209.",
    type: "success",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  },
];

export default function DeliveryNotifications() {
  return (
    <RoleNotificationsPage
      eyebrow="Delivery Alerts"
      title="Delivery Notifications"
      description="Dispatch assignments, priority route updates, and handover confirmations."
      seedItems={seed}
    />
  );
}
