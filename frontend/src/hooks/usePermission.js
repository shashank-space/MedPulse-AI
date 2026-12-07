import useAuth from "./useAuth";
import { getRoleDashboardPath, hasRole } from "../utils/permissions";

export default function usePermission() {
  const { user } = useAuth();

  return {
    role: user?.role || null,
    hasRole: (allowedRoles) => hasRole(user, allowedRoles),
    dashboardPath: getRoleDashboardPath(user?.role),
  };
}
