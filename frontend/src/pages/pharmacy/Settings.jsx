import RoleSettingsPage from "../../components/common/RoleSettingsPage";

export default function PharmacySettings() {
  return (
    <RoleSettingsPage
      storageKey="medpulse_pharmacy_settings"
      eyebrow="Store Configuration"
      title="Pharmacy Settings"
      description="Configure store license details, low-stock thresholds, and delivery partner dispatch."
      defaultSettings={{
        storeName: "MedCare Apollo Pharmacy",
        licenseNo: "MP-BPL-4410",
        lowStockAlertLevel: "25",
        autoDispatchDelivery: true,
        expiryWarningDays: true,
        acceptPhcTransfers: true,
      }}
      fields={[
        { key: "storeName", label: "Pharmacy Name" },
        { key: "licenseNo", label: "Drug License Number" },
        { key: "lowStockAlertLevel", label: "Low-Stock Threshold (Units)", type: "number" },
      ]}
      toggles={[
        {
          key: "autoDispatchDelivery",
          label: "Auto-Assign Delivery Partners",
          description: "Automatically create a Delivery Partner task when orders are packed.",
        },
        {
          key: "expiryWarningDays",
          label: "60-Day Expiry Warnings",
          description: "Highlight batches expiring within 60 days on dashboard.",
        },
        {
          key: "acceptPhcTransfers",
          label: "Participate in PHC Emergency Transfers",
          description: "Allow nearby PHCs to request urgent stock transfers.",
        },
      ]}
    />
  );
}
