import RoleNotificationsPage from "../../components/notifications/RoleNotificationsPage";

const seed = [
  {
    id: "doc-n1",
    title: "New Patient Connection Request",
    message: "Suresh Tiwari requested ongoing diabetes & hypertension follow-up.",
    type: "info",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: "doc-n2",
    title: "Upcoming Video Consultation",
    message: "Aarav Sharma appointment starts at 10:30 AM.",
    type: "warning",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 65).toISOString(),
  },
];

export default function DoctorNotifications() {
  return (
    <RoleNotificationsPage
      eyebrow="Clinical Alerts"
      title="Doctor Notifications"
      description="Appointment reminders, new patient requests, and lab report updates."
      seedItems={seed}
    />
  );
}
