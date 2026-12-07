
import { useEffect, useState } from "react";
import {
  Settings,
  UserRound,
  Bell,
  ShieldCheck,
  Save,
  RotateCcw,
  Mail,
  Phone,
  MapPin,
  Globe,
  Lock,
  CheckCircle2,
} from "lucide-react";

const STORAGE_KEY = "medpulse_citizen_settings";

const defaultSettings = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  language: "English",
  appointmentAlerts: true,
  medicineReminders: true,
  healthTips: true,
  doctorUpdates: true,
  emailNotifications: true,
  profileVisibility: "Private",
  shareHealthRecords: false,
};

const sections = [
  { id: "profile", label: "Personal Information", icon: UserRound },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy & Security", icon: ShieldCheck },
  { id: "preferences", label: "Preferences", icon: Settings },
];

export default function CitizenSettings() {
  const [settings, setSettings] = useState(defaultSettings);
  const [activeSection, setActiveSection] = useState("profile");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "null"
      );

      if (stored) {
        setSettings({ ...defaultSettings, ...stored });
      }

      // Prefill from the existing demo session when available.
      const session = JSON.parse(
        localStorage.getItem("medpulse_demo_session") || "null"
      );

      if (session) {
        setSettings((previous) => ({
          ...previous,
          fullName:
            previous.fullName ||
            session.name ||
            session.fullName ||
            "",
          email: previous.email || session.email || "",
        }));
      }
    } catch (error) {
      console.error("Unable to load citizen settings:", error);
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
      console.error("Unable to save citizen settings:", error);
      alert("Unable to save settings. Please try again.");
    }
  };

  const handleReset = () => {
    if (!window.confirm("Reset your settings to their default values?")) {
      return;
    }

    setSettings(defaultSettings);
    localStorage.removeItem(STORAGE_KEY);
    setSaved(false);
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
        className={`relative w-11 h-6 rounded-full shrink-0 transition-colors ${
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
          className={`w-full py-3 pr-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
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
              <span className="text-sm font-semibold">Citizen Account</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Settings
            </h1>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Manage your personal information and account preferences.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 text-sm font-medium"
            >
              <RotateCcw size={16} />
              Reset
            </button>

            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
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

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-3">
              <p className="px-3 py-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                Account Settings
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

          {/* Content */}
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
                    Manage your {currentSection?.label.toLowerCase()}.
                  </p>
                </div>
              </div>

              {/* Personal Information */}
              {activeSection === "profile" && (
                <div className="pt-6 space-y-5">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      Personal Details
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 mb-5">
                      Keep your contact information up to date.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <InputField
                      label="Full Name"
                      value={settings.fullName}
                      onChange={(e) =>
                        updateSetting("fullName", e.target.value)
                      }
                      placeholder="Enter your full name"
                      icon={UserRound}
                    />

                    <InputField
                      label="Email Address"
                      type="email"
                      value={settings.email}
                      onChange={(e) =>
                        updateSetting("email", e.target.value)
                      }
                      placeholder="Enter your email"
                      icon={Mail}
                    />

                    <InputField
                      label="Phone Number"
                      value={settings.phone}
                      onChange={(e) =>
                        updateSetting("phone", e.target.value)
                      }
                      placeholder="Enter your phone number"
                      icon={Phone}
                    />

                    <InputField
                      label="Address"
                      value={settings.address}
                      onChange={(e) =>
                        updateSetting("address", e.target.value)
                      }
                      placeholder="Enter your address"
                      icon={MapPin}
                    />
                  </div>

                  <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900">
                    <p className="text-sm font-semibold text-blue-800 dark:text-blue-300">
                      Profile information
                    </p>
                    <p className="text-xs text-blue-700 dark:text-blue-400 mt-1">
                      These changes are currently saved as local preferences.
                      They do not update your registered account on the server.
                    </p>
                  </div>
                </div>
              )}

              {/* Notifications */}
              {activeSection === "notifications" && (
                <div className="pt-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Notification Preferences
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 mb-3">
                    Choose which updates you want to receive.
                  </p>

                  <Toggle
                    label="Appointment Alerts"
                    description="Get updates about appointments and consultations."
                    checked={settings.appointmentAlerts}
                    onChange={(value) =>
                      updateSetting("appointmentAlerts", value)
                    }
                  />

                  <Toggle
                    label="Medicine Reminders"
                    description="Receive reminders for your medicine schedule."
                    checked={settings.medicineReminders}
                    onChange={(value) =>
                      updateSetting("medicineReminders", value)
                    }
                  />

                  <Toggle
                    label="Health Tips"
                    description="Receive health awareness tips and updates."
                    checked={settings.healthTips}
                    onChange={(value) =>
                      updateSetting("healthTips", value)
                    }
                  />

                  <Toggle
                    label="Doctor Updates"
                    description="Receive updates from your connected doctors."
                    checked={settings.doctorUpdates}
                    onChange={(value) =>
                      updateSetting("doctorUpdates", value)
                    }
                  />

                  <Toggle
                    label="Email Notifications"
                    description="Receive selected notifications through email."
                    checked={settings.emailNotifications}
                    onChange={(value) =>
                      updateSetting("emailNotifications", value)
                    }
                  />
                </div>
              )}

              {/* Privacy */}
              {activeSection === "privacy" && (
                <div className="pt-6 space-y-5">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      Privacy & Security
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      Control how your information is shared.
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Profile Visibility
                    </label>

                    <select
                      value={settings.profileVisibility}
                      onChange={(e) =>
                        updateSetting("profileVisibility", e.target.value)
                      }
                      className="w-full max-w-md px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Private">Private</option>
                      <option value="Connected Doctors">Connected Doctors</option>
                    </select>
                  </div>

                  <Toggle
                    label="Share Health Records"
                    description="Preference to allow connected doctors to access your health records."
                    checked={settings.shareHealthRecords}
                    onChange={(value) =>
                      updateSetting("shareHealthRecords", value)
                    }
                  />

                  <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900">
                    <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
                      <Lock size={17} />
                      <span className="text-sm font-semibold">
                        Protect your health information
                      </span>
                    </div>
                    <p className="text-xs text-amber-700 dark:text-amber-400 mt-2">
                      Never share your password or sensitive health
                      information with unauthorized people.
                    </p>
                  </div>
                </div>
              )}

              {/* Preferences */}
              {activeSection === "preferences" && (
                <div className="pt-6 space-y-5">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      Application Preferences
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      Set your preferred application language.
                    </p>
                  </div>

                  <div className="max-w-md">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <Globe size={16} className="inline mr-2" />
                      Preferred Language
                    </label>

                    <select
                      value={settings.language}
                      onChange={(e) =>
                        updateSetting("language", e.target.value)
                      }
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option>English</option>
                      <option>Hindi</option>
                      <option>Tamil</option>
                    </select>

                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                      Your main application language selector remains
                      available in the top navigation bar.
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
