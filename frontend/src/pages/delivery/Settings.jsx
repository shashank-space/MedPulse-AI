import RoleSettingsPage from "../../components/common/RoleSettingsPage";

export default function DeliverySettings() {
  return (
    <RoleSettingsPage
      storageKey="medpulse_delivery_settings"
      eyebrow="Partner Preferences"
      title="Delivery Partner Settings"
      description="Configure vehicle type, active service radius, and route alert preferences."
      defaultSettings={{
        vehicleType: "Two-Wheeler",
        serviceRadiusKm: "15",
        shiftWindow: "08:00 AM - 08:00 PM",
        urgentAlerts: true,
        gpsTracking: true,
        autoAcceptNearby: false,
      }}
      fields={[
        {
          key: "vehicleType",
          label: "Vehicle Type",
          type: "select",
          options: ["Two-Wheeler", "Electric Scooter", "Medical Van"],
        },
        { key: "serviceRadiusKm", label: "Service Radius (km)", type: "number" },
        { key: "shiftWindow", label: "Preferred Shift Hours" },
      ]}
      toggles={[
        {
          key: "urgentAlerts",
          label: "Urgent Dispatch Sound Alerts",
          description: "Notify immediately for critical or cold-chain orders.",
        },
        {
          key: "gpsTracking",
          label: "Live Route Sharing",
          description: "Share ETA updates with pharmacies and citizens.",
        },
        {
          key: "autoAcceptNearby",
          label: "Auto-Accept Within 3 km",
          description: "Automatically queue nearby standard deliveries.",
        },
      ]}
    />
  );
}
