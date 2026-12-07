import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  LocateFixed,
  HeartPulse,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";
import useAuth from "../../hooks/useAuth";
import useLanguage from "../../hooks/useLanguage";
import LanguageSwitcher from "../../components/common/LanguageSwitcher";
import ThemeToggle from "../../components/common/ThemeToggle";

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

function Register() {
  const { register } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "CITIZEN",
    specialization: "",
    facilityName: "",
    vehicleType: "",
    location: {
      country: "India",
      state: "",
      city: "",
      pincode: "",
      latitude: null,
      longitude: null,
    },
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [locationMessage, setLocationMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [citySuggestions, setCitySuggestions] = useState([]);

  useEffect(() => {
    const city = formData.location.city.trim();
    if (city.length < 2) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams({
          format: "jsonv2",
          addressdetails: "1",
          limit: "6",
          countrycodes: "in",
          q: `${city}, ${formData.location.state}, India`,
        });

        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?${params}`,
          {
            signal: controller.signal,
            headers: { "Accept-Language": "en" },
          }
        );

        if (!response.ok) return;
        const results = await response.json();
        const suggestions = results
          .map((item) => {
            const address = item.address || {};
            return (
              address.city ||
              address.town ||
              address.village ||
              address.municipality ||
              address.suburb ||
              item.name
            );
          })
          .filter(Boolean);

        setCitySuggestions([...new Set(suggestions)]);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("City suggestion error:", err);
        }
      }
    }, 600);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [formData.location.city, formData.location.state]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (["country", "state", "city", "pincode"].includes(name)) {
      if (name === "city" && value.trim().length < 2) {
        setCitySuggestions([]);
      }
      setFormData((previous) => ({
        ...previous,
        location: {
          ...previous.location,
          [name]: value,
          ...(name === "state" || name === "city"
            ? { latitude: null, longitude: null }
            : {}),
        },
      }));
      setLocationMessage("");
    } else {
      setFormData((previous) => ({
        ...previous,
        [name]: value,
      }));
    }
  };

  const getCurrentLocation = () => {
    setError("");
    setLocationMessage("");

    if (!navigator.geolocation) {
      setLocationMessage(
        "Location is not supported by this browser. Please enter your address manually."
      );
      return;
    }

    setLocationLoading(true);
    setLocationMessage("Getting your current coordinates...");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        setFormData((previous) => ({
          ...previous,
          location: { ...previous.location, latitude, longitude },
        }));

        try {
          const params = new URLSearchParams({
            format: "jsonv2",
            lat: latitude,
            lon: longitude,
            zoom: "10",
            addressdetails: "1",
          });

          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?${params}`,
            { headers: { "Accept-Language": "en" } }
          );

          if (!response.ok) throw new Error("Address lookup failed.");

          const result = await response.json();
          const address = result.address || {};

          const detectedCity =
            address.city ||
            address.town ||
            address.village ||
            address.municipality ||
            address.county ||
            address.suburb ||
            "";
          const detectedState = address.state || "";
          const detectedCountry = address.country || "";
          const detectedPincode = address.postcode || "";

          setFormData((previous) => ({
            ...previous,
            location: {
              ...previous.location,
              country: detectedCountry || previous.location.country,
              state: detectedState || previous.location.state,
              city: detectedCity || previous.location.city,
              pincode: /^\d{6}$/.test(detectedPincode)
                ? detectedPincode
                : previous.location.pincode,
              latitude,
              longitude,
            },
          }));

          setLocationMessage(
            detectedCity && detectedState
              ? "Location detected and address fields filled automatically. Please verify."
              : "Coordinates captured. Please complete the remaining address fields."
          );
        } catch {
          setLocationMessage(
            "Coordinates captured, but address lookup failed. Please fill in the address manually."
          );
        } finally {
          setLocationLoading(false);
        }
      },
      (geoError) => {
        let message = "Unable to get your location. Please enter it manually.";
        if (geoError.code === 1) {
          message = "Location permission denied. Enter your address manually.";
        } else if (geoError.code === 2) {
          message = "Location unavailable. Please try again.";
        } else if (geoError.code === 3) {
          message = "Location request timed out. Please try again.";
        }
        setLocationMessage(message);
        setLocationLoading(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const location = formData.location;
    if (
      !location.country.trim() ||
      !location.state.trim() ||
      !location.city.trim() ||
      !location.pincode.trim()
    ) {
      setError("Please complete all location fields.");
      return;
    }

    if (!/^\d{6}$/.test(location.pincode.trim())) {
      setError("Please enter a valid 6-digit Indian PIN code.");
      return;
    }

    setLoading(true);
    try {
      await register(formData);
      navigate("/login", {
        state: {
          registeredEmail: formData.email,
          registeredMessage: t("registrationSuccess"),
        },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          t("registrationFailed")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-10 dark:bg-slate-950">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-teal-400/20 blur-3xl dark:bg-teal-500/10" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-500/10" />

      <div className="absolute right-4 top-4 z-20 flex items-center gap-2">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>

      <div className="surface-card relative z-10 w-full max-w-lg p-6 shadow-xl sm:p-8">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-600 text-white shadow-md">
            <HeartPulse size={24} />
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
            {t("createAccount")}
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            {t("registerSubtitle")}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t("fullName")} *
              </label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full name"
                required
                className="input-field py-2.5"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t("phone")}
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="input-field py-2.5"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              {t("email")} *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              required
              className="input-field py-2.5"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t("password")} *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min. 6 chars"
                  minLength={6}
                  required
                  className="input-field py-2.5 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-600"
                  aria-label="Toggle password"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t("confirmPassword")} *
              </label>
              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                minLength={6}
                required
                className="input-field py-2.5"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              {t("role")} *
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="input-field py-2.5"
            >
              <option value="CITIZEN">Citizen / Patient</option>
              <option value="PHARMACY">Pharmacy</option>
              <option value="PHC">Primary Health Centre (PHC)</option>
              <option value="DOCTOR">Doctor</option>
              <option value="DELIVERY">Delivery Partner</option>
              <option value="ADMIN">Administrator</option>
            </select>
          </div>

          {formData.role === "DOCTOR" && (
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Medical Specialization
              </label>
              <input
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                placeholder="e.g., General Physician, Cardiologist"
                className="input-field py-2.5"
              />
            </div>
          )}

          {(formData.role === "PHARMACY" || formData.role === "PHC") && (
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Facility / Store Name
              </label>
              <input
                name="facilityName"
                value={formData.facilityName}
                onChange={handleChange}
                placeholder="Registered Pharmacy or PHC Name"
                className="input-field py-2.5"
              />
            </div>
          )}

          {formData.role === "DELIVERY" && (
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Vehicle Type
              </label>
              <select
                name="vehicleType"
                value={formData.vehicleType}
                onChange={handleChange}
                className="input-field py-2.5"
              >
                <option value="">Select vehicle</option>
                <option value="Two-Wheeler">Two-Wheeler</option>
                <option value="Electric Scooter">Electric Scooter</option>
                <option value="Medical Van">Medical Van</option>
              </select>
            </div>
          )}

          <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="mb-3 flex items-center gap-2">
              <MapPin className="text-teal-600 dark:text-teal-400" size={19} />
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {t("locationInformation")}
              </h3>
            </div>

            <button
              type="button"
              onClick={getCurrentLocation}
              disabled={locationLoading}
              className="btn-secondary w-full border-teal-500/40 text-teal-700 hover:bg-teal-50 dark:border-teal-700 dark:text-teal-300 dark:hover:bg-teal-950/40"
            >
              <LocateFixed size={17} />
              {locationLoading ? "Detecting location..." : "Use my current location"}
            </button>

            {locationMessage && (
              <p className="mt-3 rounded-xl bg-teal-50 p-3 text-xs text-teal-700 dark:bg-teal-950/50 dark:text-teal-300">
                {locationMessage}
              </p>
            )}

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t("country")}
                </label>
                <select
                  name="country"
                  value={formData.location.country}
                  onChange={handleChange}
                  required
                  className="input-field"
                >
                  <option value="India">India</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t("state")}
                </label>
                <select
                  name="state"
                  value={formData.location.state}
                  onChange={handleChange}
                  required
                  className="input-field"
                >
                  <option value="">Select state</option>
                  {INDIAN_STATES.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t("city")}
                </label>
                <input
                  name="city"
                  list="medpulse-city-suggestions"
                  value={formData.location.city}
                  onChange={handleChange}
                  placeholder="Start typing your city..."
                  autoComplete="off"
                  required
                  className="input-field"
                />
                <datalist id="medpulse-city-suggestions">
                  {citySuggestions.map((city, index) => (
                    <option key={`${city}-${index}`} value={city} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t("pincode")}
                </label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.location.pincode}
                  onChange={(event) => {
                    const value = event.target.value.replace(/\D/g, "").slice(0, 6);
                    setFormData((previous) => ({
                      ...previous,
                      location: { ...previous.location, pincode: value },
                    }));
                  }}
                  placeholder="6-digit PIN"
                  maxLength={6}
                  inputMode="numeric"
                  required
                  className="input-field"
                />
              </div>
            </div>
          </div>

          {error && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-600 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || locationLoading}
            className="btn-primary w-full py-3"
          >
            {loading ? t("creatingAccount") : t("createAccount")}
            <ArrowRight size={16} />
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
          {t("alreadyHaveAccount")}{" "}
          <Link
            to="/login"
            className="font-semibold text-teal-600 hover:text-teal-700 dark:text-teal-400"
          >
            {t("login")}
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
