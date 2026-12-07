
import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Save,
  LoaderCircle,
} from "lucide-react";

const SESSION_KEY = "medpulse_demo_session";
const USERS_KEY = "medpulse_demo_users";

const emptyLocation = {
  country: "India",
  state: "",
  city: "",
  pincode: "",
  latitude: null,
  longitude: null,
};

function readSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

function Profile() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    location: emptyLocation,
  });

  useEffect(() => {
    const session = readSession();
    const user = session?.user;

    if (!user) {
      setError("User information could not be found. Please log in again.");
      setLoading(false);
      return;
    }

    setFormData({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      role: user.role || "",
      location: {
        ...emptyLocation,
        ...(user.location || {}),
      },
    });

    setLoading(false);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
    setError("");
  };

  const handleLocationChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      location: {
        ...previous.location,
        [name]: value,
      },
    }));

    setMessage("");
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const session = readSession();

      if (!session?.user) {
        throw new Error("Your session has expired. Please log in again.");
      }

      if (!formData.name.trim()) {
        throw new Error("Please enter your name.");
      }

      if (
        formData.location.pincode &&
        !/^\d{6}$/.test(formData.location.pincode)
      ) {
        throw new Error("Please enter a valid 6-digit PIN code.");
      }

      const updatedUser = {
        ...session.user,
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        location: {
          ...formData.location,
          country: formData.location.country.trim(),
          state: formData.location.state.trim(),
          city: formData.location.city.trim(),
          pincode: formData.location.pincode.trim(),
        },
      };

      // Update the current login session.
      const updatedSession = {
        ...session,
        user: updatedUser,
      };

      localStorage.setItem(
        SESSION_KEY,
        JSON.stringify(updatedSession)
      );

      // Update the registered user record as well.
      const users = JSON.parse(
        localStorage.getItem(USERS_KEY) || "[]"
      );

      const updatedUsers = users.map((user) =>
        user.id === updatedUser.id
          ? {
              ...user,
              name: updatedUser.name,
              phone: updatedUser.phone,
              location: updatedUser.location,
            }
          : user
      );

      localStorage.setItem(
        USERS_KEY,
        JSON.stringify(updatedUsers)
      );
      window.dispatchEvent(new Event("medpulse-profile-updated"));

      setFormData((previous) => ({
        ...previous,
        name: updatedUser.name,
        phone: updatedUser.phone,
        location: updatedUser.location,
      }));

      setMessage("Your profile has been updated successfully.");
    } catch (err) {
      setError(err.message || "Unable to update your profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <LoaderCircle className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  if (error && !formData.email) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
        {error}
      </div>
    );
  }

  const roleLabel = formData.role
    ? formData.role.charAt(0) + formData.role.slice(1).toLowerCase()
    : "User";

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white md:text-3xl">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          View and manage your personal and account information.
        </p>
      </div>

      {/* Profile header */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="h-28 bg-gradient-to-r from-blue-600 to-cyan-500" />

        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-wrap items-end gap-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-blue-100 text-blue-700 shadow-sm dark:border-slate-800 dark:bg-slate-700 dark:text-blue-300">
              <UserRound size={42} />
            </div>

            <div className="pb-1">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                {formData.name}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {formData.email}
              </p>
            </div>

            <span className="mb-1 ml-auto rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
              {roleLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Account information */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-lg bg-blue-100 p-2 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
            <UserRound size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-slate-800 dark:text-white">
              Personal Information
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Update your personal details.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Full Name
              </label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  value={formData.email}
                  readOnly
                  className="w-full rounded-lg border border-slate-200 bg-slate-100 py-3 pl-10 pr-4 text-slate-500 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400"
                />
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Email cannot be changed here.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Phone Number
              </label>
              <div className="relative">
                <Phone
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-4 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                  placeholder="Enter phone number"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Account Role
              </label>
              <div className="relative">
                <ShieldCheck
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={roleLabel}
                  readOnly
                  className="w-full rounded-lg border border-slate-200 bg-slate-100 py-3 pl-10 pr-4 text-slate-500 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6 dark:border-slate-700">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-emerald-100 p-2 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                <MapPin size={20} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-800 dark:text-white">
                  Location Details
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Manage the location associated with your account.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {[
                ["country", "Country", "Enter country"],
                ["state", "State", "Enter state"],
                ["city", "City / Town / Village", "Enter city"],
                ["pincode", "PIN Code", "6-digit PIN code"],
              ].map(([name, label, placeholder]) => (
                <div key={name}>
                  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    {label}
                  </label>
                  <input
                    name={name}
                    value={formData.location[name] || ""}
                    onChange={handleLocationChange}
                    maxLength={name === "pincode" ? 6 : undefined}
                    inputMode={name === "pincode" ? "numeric" : undefined}
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                    placeholder={placeholder}
                  />
                </div>
              ))}
            </div>

            {typeof formData.location.latitude === "number" &&
              typeof formData.location.longitude === "number" && (
                <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                  <MapPin size={14} className="mr-1 inline" />
                  Saved GPS coordinates are available for location-based
                  features.
                </p>
              )}
          </div>

          {message && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300">
              {message}
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
              {error}
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={18} />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Profile;
