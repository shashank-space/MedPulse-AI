import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Search,
  Pill,
  MapPin,
  FileText,
  Bell,
  Users,
  Package,
  ArrowLeftRight,
  BarChart3,
  ClipboardList,
  UserRound,
  CalendarDays,
  Brain,
  X,
  Stethoscope,
  Settings,
  ClipboardCheck,
  HeartPulse,
  Building2,
  AlertTriangle,
  Sparkles,
} from "lucide-react";

import useLanguage from "../hooks/useLanguage";
import { getRoleMeta } from "../utils/permissions";

const CURRENT_YEAR = 2026;

const menuItems = {
  CITIZEN: [
    { labelKey: "dashboard", label: "Dashboard", path: "/citizen/dashboard", icon: LayoutDashboard },
    { labelKey: "medicineSearch", label: "Medicine Search", path: "/citizen/medicine-search", icon: Search },
    { labelKey: "medicineRequests", label: "Medicine Requests", path: "/citizen/medicine-requests", icon: ClipboardList },
    { labelKey: "recommendations", label: "Recommendations", path: "/citizen/recommendations", icon: Sparkles },
    { labelKey: "nearbyPharmacies", label: "Nearby Pharmacies", path: "/citizen/pharmacies", icon: MapPin },
    { labelKey: "prescriptions", label: "Prescriptions", path: "/citizen/prescriptions", icon: FileText },
    { labelKey: "reminders", label: "Reminders", path: "/citizen/reminders", icon: Bell },
    { labelKey: "chatbot", label: "AI Health Assistant", path: "/citizen/chatbot", icon: Brain },
    { labelKey: "findDoctors", label: "Find Doctors", path: "/citizen/find-doctors", icon: Stethoscope },
    { labelKey: "myDoctors", label: "My Doctors", path: "/citizen/my-doctors", icon: Users },
    { labelKey: "notifications", label: "Notifications", path: "/citizen/notifications", icon: Bell },
    { labelKey: "profile", label: "My Profile", path: "/citizen/profile", icon: UserRound },
    { labelKey: "settings", label: "Settings", path: "/citizen/settings", icon: Settings },
  ],

  PHARMACY: [
    { labelKey: "dashboard", label: "Dashboard", path: "/pharmacy/dashboard", icon: LayoutDashboard },
    { labelKey: "inventory", label: "Inventory", path: "/pharmacy/inventory", icon: Package },
    { labelKey: "medicines", label: "Medicines", path: "/pharmacy/medicines", icon: Pill },
    { labelKey: "transfers", label: "Stock Transfers", path: "/pharmacy/transfers", icon: ArrowLeftRight },
    { labelKey: "medicineRequests", label: "Incoming Requests", path: "/pharmacy/transfer-requests", icon: ClipboardList },
    { labelKey: "reports", label: "Reports", path: "/pharmacy/reports", icon: BarChart3 },
    { labelKey: "notifications", label: "Notifications", path: "/pharmacy/notifications", icon: Bell },
    { labelKey: "profile", label: "My Profile", path: "/pharmacy/profile", icon: UserRound },
    { labelKey: "settings", label: "Settings", path: "/pharmacy/settings", icon: Settings },
  ],

  PHC: [
    { labelKey: "dashboard", label: "Dashboard", path: "/phc/dashboard", icon: LayoutDashboard },
    { labelKey: "inventory", label: "Inventory", path: "/phc/inventory", icon: Package },
    { labelKey: "medicineRequests", label: "Medicine Requests", path: "/phc/medicine-requests", icon: ClipboardList },
    { labelKey: "transfers", label: "Transfers", path: "/phc/transfers", icon: ArrowLeftRight },
    { labelKey: "patients", label: "Patients", path: "/phc/patients", icon: Users },
    { labelKey: "reports", label: "Reports", path: "/phc/reports", icon: BarChart3 },
    { labelKey: "notifications", label: "Notifications", path: "/phc/notifications", icon: Bell },
    { labelKey: "profile", label: "My Profile", path: "/phc/profile", icon: UserRound },
    { labelKey: "settings", label: "Settings", path: "/phc/settings", icon: Settings },
  ],

  DELIVERY: [
    { labelKey: "dashboard", label: "Dashboard", path: "/delivery/dashboard", icon: LayoutDashboard },
    { labelKey: "assignedDeliveries", label: "Assigned Deliveries", path: "/delivery/assigned-deliveries", icon: ClipboardCheck },
    { labelKey: "deliveryHistory", label: "Delivery History", path: "/delivery/delivery-history", icon: ClipboardList },
    { labelKey: "reports", label: "Reports", path: "/delivery/reports", icon: BarChart3 },
    { labelKey: "notifications", label: "Notifications", path: "/delivery/notifications", icon: Bell },
    { labelKey: "profile", label: "My Profile", path: "/delivery/profile", icon: UserRound },
    { labelKey: "settings", label: "Settings", path: "/delivery/settings", icon: Settings },
  ],

  DOCTOR: [
    { labelKey: "dashboard", label: "Dashboard", path: "/doctor/dashboard", icon: LayoutDashboard },
    { labelKey: "appointments", label: "Appointments", path: "/doctor/appointments", icon: CalendarDays },
    { labelKey: "myPatients", label: "My Patients", path: "/doctor/my-patients", icon: Users },
    { labelKey: "connectionRequests", label: "Connection Requests", path: "/doctor/connection-requests", icon: ClipboardList },
    { labelKey: "prescriptions", label: "Prescriptions", path: "/doctor/prescriptions", icon: FileText },
    { labelKey: "schedule", label: "Schedule", path: "/doctor/schedule", icon: CalendarDays },
    { labelKey: "reports", label: "Reports", path: "/doctor/reports", icon: BarChart3 },
    { labelKey: "notifications", label: "Notifications", path: "/doctor/notifications", icon: Bell },
    { labelKey: "profile", label: "My Profile", path: "/doctor/profile", icon: UserRound },
    { labelKey: "settings", label: "Settings", path: "/doctor/settings", icon: Settings },
  ],

  ADMIN: [
    { labelKey: "dashboard", label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { labelKey: "users", label: "User Management", path: "/admin/users", icon: Users },
    { labelKey: "pharmacies", label: "Pharmacies", path: "/admin/pharmacies", icon: MapPin },
    { labelKey: "phcs", label: "PHC Centres", path: "/admin/phcs", icon: Building2 },
    { labelKey: "inventory", label: "Global Inventory", path: "/admin/inventory", icon: Package },
    { labelKey: "shortages", label: "Shortage Alerts", path: "/admin/shortages", icon: AlertTriangle },
    { labelKey: "transfers", label: "Network Transfers", path: "/admin/transfers", icon: ArrowLeftRight },
    { labelKey: "analytics", label: "Analytics", path: "/admin/analytics", icon: BarChart3 },
    { labelKey: "aiInsights", label: "AI Insights", path: "/admin/ai-insights", icon: Brain },
    { labelKey: "reports", label: "Reports", path: "/admin/reports", icon: FileText },
    { labelKey: "notifications", label: "Notifications", path: "/admin/notifications", icon: Bell },
    { labelKey: "profile", label: "My Profile", path: "/admin/profile", icon: UserRound },
    { labelKey: "settings", label: "Settings", path: "/admin/settings", icon: Settings },
  ],
};

function getLoggedInUser() {
  try {
    const session = JSON.parse(
      localStorage.getItem("medpulse_demo_session") || "null"
    );
    if (session?.user) return session.user;
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

function Sidebar({ isOpen, onClose }) {
  const { t } = useLanguage();
  const [user, setUser] = useState(getLoggedInUser);

  useEffect(() => {
    const updateUser = () => {
      setUser(getLoggedInUser());
    };

    window.addEventListener("storage", updateUser);
    window.addEventListener("medpulse-profile-updated", updateUser);

    return () => {
      window.removeEventListener("storage", updateUser);
      window.removeEventListener("medpulse-profile-updated", updateUser);
    };
  }, []);

  const role = user?.role?.toUpperCase() || "CITIZEN";
  const items = menuItems[role] || menuItems.CITIZEN;
  const roleMeta = getRoleMeta(role);
  const displayName = user?.name || user?.fullName || "User";

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-68 shrink-0 flex-col
          border-r border-slate-200/80 bg-white
          transition-transform duration-300
          dark:border-slate-800 dark:bg-slate-900
          lg:sticky lg:top-0 lg:z-30 lg:h-screen lg:w-64 lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 text-white shadow-sm">
              <HeartPulse size={20} />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold leading-none text-slate-900 dark:text-white">
                MedPulse <span className="text-teal-600 dark:text-teal-400">AI</span>
              </h2>
              <p className="mt-1 text-[11px] font-medium text-slate-400">
                Health Platform
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="border-b border-slate-100 px-4 py-3.5 dark:border-slate-800">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-2.5 dark:bg-slate-800/70">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 font-display font-bold text-white shadow-sm">
              {displayName.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                {displayName}
              </p>
              <p className="truncate text-[11px] font-medium text-teal-600 dark:text-teal-400">
                {roleMeta.label}
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {t("navigation")}
          </p>

          {items.map((item) => {
            const Icon = item.icon;
            const translated = t(item.labelKey);
            const label =
              translated && translated !== item.labelKey ? translated : item.label;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                  }`
                }
              >
                <Icon size={18} className="shrink-0" />
                <span className="truncate">{label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 px-5 py-3.5 dark:border-slate-800">
          <p className="text-center text-[11px] font-medium text-slate-400">
            © {CURRENT_YEAR} MedPulse AI
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
