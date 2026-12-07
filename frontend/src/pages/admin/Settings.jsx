import RoleSettingsPage from "../../components/common/RoleSettingsPage";

export default function AdminSettings() {
  return (
    <RoleSettingsPage
      storageKey="medpulse_admin_settings"
      eyebrow="Platform Configuration"
      title="Admin Settings"
      description="Configure network alert thresholds, AI forecasting intervals, and governance policies."
      defaultSettings={{
        lowStockThreshold: "20",
        forecastHorizonDays: "30",
        environmentMode: "Local Sync Mode",
        autoVerifyPharmacies: false,
        shortageEscalation: true,
        auditLogging: true,
      }}
      fields={[
        { key: "lowStockThreshold", label: "Global Low-Stock Threshold (Units)", type: "number" },
        { key: "forecastHorizonDays", label: "AI Forecast Window (Days)", type: "number" },
        {
          key: "environmentMode",
          label: "API Integration Mode",
          type: "select",
          options: ["Local Sync Mode", "Backend REST API"],
        },
      ]}
      toggles={[
        {
          key: "shortageEscalation",
          label: "Automatic Shortage Escalation",
          description: "Alert regional PHCs and depots when stock drops below threshold.",
        },
        {
          key: "auditLogging",
          label: "Detailed Audit Logging",
          description: "Record all user verifications and stock transfer approvals.",
        },
        {
          key: "autoVerifyPharmacies",
          label: "Auto-Approve Verified License Prefixes",
          description: "Streamline onboarding for pre-registered pharmacy chains.",
        },
      ]}
    />
  );
}
