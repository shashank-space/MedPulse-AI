import { useCallback, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  HeartPulse,
  Menu,
  X,
  ArrowRight,
  PhoneCall,
  Siren,
  Stethoscope,
  ShieldCheck,
  CheckCircle2,
  Award,
} from "lucide-react";
import Footer from "../components/Footer";
import ThemeToggle from "../components/common/ThemeToggle";
import LanguageSwitcher from "../components/common/LanguageSwitcher";
import Modal from "../components/Modal";
import useLanguage from "../hooks/useLanguage";
import useAuth from "../hooks/useAuth";
import useWorkflowSync from "../hooks/useWorkflowSync";
import { getRoleDashboardPath } from "../utils/permissions";
import { createEmergencyAlert, getEmergencyAlerts } from "../services/workflowHub";

function PublicLayout() {
  const { t } = useLanguage();
  const { isAuthenticated, user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [activeAlert, setActiveAlert] = useState(null);
  const [emergencyForm, setEmergencyForm] = useState({
    patientName: user?.name || "",
    phone: user?.phone || "",
    city: user?.location?.city || "",
    target: "BOTH",
    description: "",
  });

  useWorkflowSync(
    useCallback(() => {
      if (!activeAlert?.id) return;
      const latest = getEmergencyAlerts().find((a) => a.id === activeAlert.id);
      if (latest) setActiveAlert(latest);
    }, [activeAlert?.id])
  );

  const navLinks = [
    { to: "/", label: t("home") },
    { to: "/about", label: t("about") },
    { to: "/services", label: t("services") },
    { to: "/contact", label: t("contact") },
    { to: "/faq", label: t("faq") },
  ];

  const dashboardPath = isAuthenticated ? getRoleDashboardPath(user?.role) : "/login";

  const handleEmergencySubmit = (e) => {
    e.preventDefault();
    const created = createEmergencyAlert(emergencyForm);
    setActiveAlert(created);
  };

  const openEmergencyModal = () => {
    setActiveAlert(null);
    setEmergencyForm((prev) => ({
      ...prev,
      patientName: prev.patientName || user?.name || "",
      phone: prev.phone || user?.phone || "",
      city: prev.city || user?.location?.city || "",
    }));
    setEmergencyOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/85">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
          {/* LEFT: BRAND LOGO */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 text-white shadow-sm">
              <HeartPulse size={20} />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              MedPulse <span className="text-teal-600 dark:text-teal-400">AI</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive
                      ? "text-teal-600 dark:text-teal-400"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* RIGHT: UTILITIES + AUTH + EMERGENCY BUTTON */}
          <div className="flex items-center gap-2.5">
            <LanguageSwitcher className="hidden sm:inline-flex" />
            <ThemeToggle />

            {isAuthenticated ? (
              <Link to={dashboardPath} className="btn-primary hidden sm:inline-flex">
                {t("openPortal")}
                <ArrowRight size={15} />
              </Link>
            ) : (
              <div className="hidden items-center gap-2 sm:flex">
                <Link
                  to="/login"
                  className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {t("login")}
                </Link>
                <Link to="/register" className="btn-primary">
                  {t("getStarted")}
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={openEmergencyModal}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 px-3.5 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-sm shadow-rose-500/30 transition hover:from-rose-700 hover:to-red-700 focus:outline-none focus:ring-4 focus:ring-rose-500/30"
              title="Direct Emergency Connect to Doctor or Admin"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              <Siren size={15} />
              <span>Emergency</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 md:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200/80 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                      isActive
                        ? "bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300"
                        : "text-slate-700 dark:text-slate-300"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <LanguageSwitcher />
                <div className="flex gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="btn-secondary"
                  >
                    {t("login")}
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary"
                  >
                    {t("register")}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* TOP-MIDDLE FOUNDER BANNER BELOW NAVBAR */}
      <div className="border-b border-teal-100/80 bg-gradient-to-r from-teal-50/80 via-white to-cyan-50/80 px-4 py-2 text-center dark:border-slate-800/80 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-white/90 px-4 py-1 text-xs font-semibold text-slate-700 shadow-sm dark:border-teal-800/70 dark:bg-slate-900 dark:text-slate-200">
          <Award size={14} className="text-teal-600 dark:text-teal-400" />
          <span>Founder:</span>
          <span className="font-display font-extrabold tracking-wider text-teal-700 dark:text-teal-400">
            VASSJJ
          </span>
        </div>
      </div>

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

      {/* EMERGENCY DIRECT CONNECT MODAL */}
      <Modal
        isOpen={emergencyOpen}
        onClose={() => setEmergencyOpen(false)}
        title="Emergency Direct Connect"
        subtitle="Connect immediately with an On-Call Doctor or System Administrator"
      >
        {activeAlert ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold">
                  Emergency Ticket: {activeAlert.id}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    activeAlert.status === "CONNECTED"
                      ? "bg-emerald-600 text-white"
                      : "bg-rose-600 text-white"
                  }`}
                >
                  {activeAlert.status === "CONNECTED"
                    ? "RESPONDER CONNECTED"
                    : "ALERT DISPATCHED"}
                </span>
              </div>
              <p className="mt-2 text-xs leading-5">
                {activeAlert.status === "CONNECTED"
                  ? `Connected with ${activeAlert.respondedBy}. Help is on the way.`
                  : "Your emergency alert has been routed immediately to the selected Doctor / Admin desk."}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase text-teal-600">
                  <Stethoscope size={14} /> On-Call Doctor Desk
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  Dr. Ananya Verma
                </p>
                <a
                  href="tel:+919893044556"
                  className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:underline"
                >
                  <PhoneCall size={12} /> +91 98930 44556
                </a>
              </div>

              <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase text-rose-600">
                  <ShieldCheck size={14} /> Admin Emergency Desk
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  24x7 Command Support
                </p>
                <a
                  href="tel:+919508565067"
                  className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
                >
                  <PhoneCall size={12} /> +91 95085 65067
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-medium text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
              <CheckCircle2 size={16} className="shrink-0" />
              <span>
                For life-threatening emergencies in India, you can also dial{" "}
                <strong>112</strong> or <strong>108</strong> immediately.
              </span>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setEmergencyOpen(false)}
                className="btn-primary"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleEmergencySubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Connect Directly With
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "DOCTOR", label: "Doctor" },
                  { id: "ADMIN", label: "Admin Desk" },
                  { id: "BOTH", label: "Doctor & Admin" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setEmergencyForm((prev) => ({ ...prev, target: opt.id }))
                    }
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      emergencyForm.target === opt.id
                        ? "border-rose-500 bg-rose-50 text-rose-700 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-300"
                        : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                placeholder="Patient Name *"
                value={emergencyForm.patientName}
                onChange={(e) =>
                  setEmergencyForm((p) => ({ ...p, patientName: e.target.value }))
                }
                required
                className="input-field"
              />
              <input
                type="tel"
                placeholder="Phone Number *"
                value={emergencyForm.phone}
                onChange={(e) =>
                  setEmergencyForm((p) => ({ ...p, phone: e.target.value }))
                }
                required
                className="input-field"
              />
            </div>

            <input
              placeholder="City / Location *"
              value={emergencyForm.city}
              onChange={(e) =>
                setEmergencyForm((p) => ({ ...p, city: e.target.value }))
              }
              required
              className="input-field"
            />

            <textarea
              rows={3}
              placeholder="Describe the urgent symptom or assistance needed *"
              value={emergencyForm.description}
              onChange={(e) =>
                setEmergencyForm((p) => ({ ...p, description: e.target.value }))
              }
              required
              className="input-field resize-none"
            />

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEmergencyOpen(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-rose-700"
              >
                <Siren size={16} />
                Send Emergency Alert
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}

export default PublicLayout;
