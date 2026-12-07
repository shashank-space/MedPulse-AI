import RoleSettingsPage from "../../components/common/RoleSettingsPage";

export default function DoctorSettings() {
  return (
    <RoleSettingsPage
      storageKey="medpulse_doctor_settings"
      eyebrow="Clinical Preferences"
      title="Doctor Settings"
      description="Manage clinic registration details, tele-health defaults, and alert preferences."
      defaultSettings={{
        clinicName: "City Health Clinic",
        registrationNo: "MPMC-2019-4481",
        consultationFee: "400",
        videoEnabled: true,
        autoConfirmFollowups: false,
        rxReminders: true,
      }}
      fields={[
        { key: "clinicName", label: "Clinic / Hospital Name" },
        { key: "registrationNo", label: "Medical Registration No." },
        { key: "consultationFee", label: "Consultation Fee (₹)", type: "number" },
      ]}
      toggles={[
        {
          key: "videoEnabled",
          label: "Enable Video Consultations",
          description: "Allow citizens to book online tele-health slots.",
        },
        {
          key: "autoConfirmFollowups",
          label: "Auto-Confirm Returning Patients",
          description: "Automatically confirm follow-up appointments within 14 days.",
        },
        {
          key: "rxReminders",
          label: "Prescription Renewal Alerts",
          description: "Receive alerts when chronic care prescriptions near expiry.",
        },
      ]}
    />
  );
}
