
import { useEffect, useState } from "react";
import {
  Settings,
  Building2,
  UserRound,
  Bell,
  ShieldCheck,
  Globe,
  Save,
  RotateCcw,
  Mail,
  Phone,
  MapPin,
  Lock,
  CheckCircle2,
} from "lucide-react";

const STORAGE_KEY = "medpulse_phc_settings";

const defaultSettings = {
  facilityName: "Primary Health Centre",
  facilityCode: "PHC-001",
  officerName: "",
  email: "",
  phone: "",
  address: "",
  language: "English",
  emailNotifications: true,
  medicineAlerts: true,
  inventoryAlerts: true,
  transferAlerts: true,
  patientAlerts: true,
  twoFactor: false,
};

const sections = [
  { id: "general", label: "General", icon: Settings },
  { id: "facility", label: "Facility Information", icon: Building2 },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: ShieldCheck },
];

export default function SettingsPage() {
  const [settings, setSettings] = useState(defaultSettings);
  const [activeSection, setActiveSection] = useState("general");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        setSettings({
          ...defaultSettings,
          ...JSON.parse(stored),
        });
      }
    } catch (error) {
      console.error("Unable to load PHC settings:", error);
    }
  }, []);

  const updateSetting = (field, value) => {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));
    setSaved(false);
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setSaved(true);
    } catch (error) {
      console.error("Unable to save PHC settings:", error);
      alert("Unable to save settings. Please try again.");
    }
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all settings?")) {
      setSettings(defaultSettings);
      localStorage.removeItem(STORAGE_KEY);
      setSaved(false);
    }
  };

  const Toggle = ({ label, description, checked, onChange }) => (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-gray-200 dark:border-gray-700 last:border-0">
      <div>
        <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
          {label}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
          checked ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
        }`}
      >
        <span
          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
            checked ? "translate-x-5" : ""
          }`}
        />
      </button>
    </div>
  );

  const InputField = ({
    label,
    value,
    onChange,
    placeholder,
    type = "text",
    icon: Icon,
  }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
        )}

        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 py-3 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
            Icon ? "pl-10" : "pl-4"
          }`}
        />
      </div>
    </div>
  );

  const currentSection = sections.find(
    (section) => section.id === activeSection
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
              <Settings size={20} />
              <span className="text-sm font-semibold">PHC Administration</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Settings
            </h1>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Manage your health centre preferences and account settings.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 text-sm font-medium"
            >
              <RotateCcw size={16} />
              Reset
            </button>

            <button
              onClick={handleSave}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm"
            >
              <Save size={16} />
              Save Changes
            </button>
          </div>
        </div>

        {saved && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 text-sm">
            <CheckCircle2 size={18} />
            Settings saved successfully on this device.
          </div>
        )}

        {/* Settings Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-3">
              <p className="px-3 py-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                Settings Menu
              </p>

              <div className="space-y-1">
                {sections.map((section) => {
                  const Icon = section.icon;
                  const active = activeSection === section.id;

                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors ${
                        active
                          ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                          : "text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}
                    >
                      <Icon size={18} />
                      {section.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 sm:p-7">
              <div className="flex items-center gap-3 pb-5 border-b border-gray-200 dark:border-gray-800">
                {currentSection && (
                  <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                    <currentSection.icon size={22} />
                  </div>
                )}

                <div>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                    {currentSection?.label}
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Configure your {currentSection?.label.toLowerCase()} preferences.
                  </p>
                </div>
              </div>

              {/* General */}
              {activeSection === "general" && (
                <div className="pt-6 space-y-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      General Preferences
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
                      Customize your PHC dashboard experience.
                    </p>

                    <div className="max-w-md">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        <Globe size={15} className="inline mr-2" />
                        Preferred Language
                      </label>

                      <select
                        value={settings.language}
                        onChange={(e) =>
                          updateSetting("language", e.target.value)
                        }
                        className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option>English</option>
                        <option>Hindi</option>
                        <option>Tamil</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900">
                    <div className="flex items-start gap-3">
                      <Settings className="text-blue-600 dark:text-blue-400 mt-0.5" size={20} />
                      <div>
                        <p className="font-semibold text-blue-800 dark:text-blue-300 text-sm">
                          Dashboard Preferences
                        </p>
                        <p className="text-xs text-blue-700 dark:text-blue-400 mt-1">
                          Your dashboard appearance is controlled by the
                          application's theme settings.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Facility Information */}
              {activeSection === "facility" && (
                <div className="pt-6 space-y-5">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      Health Centre Details
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
                      Manage your PHC's contact and facility information.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <InputField
                      label="Facility Name"
                      value={settings.facilityName}
                      onChange={(e) =>
                        updateSetting("facilityName", e.target.value)
                      }
                      placeholder="Enter facility name"
                      icon={Building2}
                    />

                    <InputField
                      label="Facility Code"
                      value={settings.facilityCode}
                      onChange={(e) =>
                        updateSetting("facilityCode", e.target.value)
                      }
                      placeholder="Enter facility code"
                    />

                    <InputField
                      label="Officer Name"
                      value={settings.officerName}
                      onChange={(e) =>
                        updateSetting("officerName", e.target.value)
                      }
                      placeholder="Enter officer name"
                      icon={UserRound}
                    />

                    <InputField
                      label="Email Address"
                      type="email"
                      value={settings.email}
                      onChange={(e) =>
                        updateSetting("email", e.target.value)
                      }
                      placeholder="Enter email address"
                      icon={Mail}
                    />

                    <InputField
                      label="Contact Number"
                      value={settings.phone}
                      onChange={(e) =>
                        updateSetting("phone", e.target.value)
                      }
                      placeholder="Enter contact number"
                      icon={Phone}
                    />

                    <InputField
                      label="Facility Address"
                      value={settings.address}
                      onChange={(e) =>
                        updateSetting("address", e.target.value)
                      }
                      placeholder="Enter facility address"
                      icon={MapPin}
                    />
                  </div>
                </div>
              )}

              {/* Notifications */}
              {activeSection === "notifications" && (
                <div className="pt-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    Notification Preferences
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                    Choose which types of alerts you want to receive.
                  </p>

                  <Toggle
                    label="Email Notifications"
                    description="Receive important updates through email."
                    checked={settings.emailNotifications}
                    onChange={(value) =>
                      updateSetting("emailNotifications", value)
                    }
                  />

                  <Toggle
                    label="Medicine Alerts"
                    description="Get alerts for medicine requests and availability."
                    checked={settings.medicineAlerts}
                    onChange={(value) =>
                      updateSetting("medicineAlerts", value)
                    }
                  />

                  <Toggle
                    label="Inventory Alerts"
                    description="Get notified about low stock and expiring medicines."
                    checked={settings.inventoryAlerts}
                    onChange={(value) =>
                      updateSetting("inventoryAlerts", value)
                    }
                  />

                  <Toggle
                    label="Transfer Alerts"
                    description="Receive updates about medicine transfers."
                    checked={settings.transferAlerts}
                    onChange={(value) =>
                      updateSetting("transferAlerts", value)
                    }
                  />

                  <Toggle
                    label="Patient Alerts"
                    description="Receive relevant patient-related notifications."
                    checked={settings.patientAlerts}
                    onChange={(value) =>
                      updateSetting("patientAlerts", value)
                    }
                  />
                </div>
              )}

              {/* Security */}
              {activeSection === "security" && (
                <div className="pt-6 space-y-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      Account Security
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
                      Review your account security preferences.
                    </p>

                    <Toggle
                      label="Two-Factor Authentication"
                      description="Preference for an additional verification step during login."
                      checked={settings.twoFactor}
                      onChange={(value) =>
                        updateSetting("twoFactor", value)
                      }
                    />
                  </div>

                  <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-700">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                        <Lock size={20} />
                      </div>

                      <div>
                        <p className="font-semibold text-gray-800 dark:text-white text-sm">
                          Password Management
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Password changes should be handled through the
                          account authentication system.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900">
                    <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                      Security Reminder
                    </p>
                    <p className="text-xs text-amber-700 dark:text-amber-400 mt-1">
                      Never share your login credentials or patient
                      information with unauthorized people.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
