import { ROLE_META, ROLE_ROUTES } from "./constants";

export function normalizeRole(role) {
  return String(role || "").trim().toUpperCase();
}

export function hasRole(user, allowedRoles = []) {
  if (!allowedRoles || allowedRoles.length === 0) return true;
  const userRole = normalizeRole(user?.role);
  return allowedRoles.map(normalizeRole).includes(userRole);
}

export function getRoleDashboardPath(role) {
  const normalized = normalizeRole(role);
  return ROLE_ROUTES[normalized] || "/";
}

export function getRoleMeta(role) {
  const normalized = normalizeRole(role);
  return (
    ROLE_META[normalized] || {
      label: normalized || "Account",
      badgeClass:
        "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
    }
  );
}
