import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { getRoleDashboardPath } from "../utils/permissions";
import Loader from "../components/Loader";

function PublicRoute() {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  if (isAuthenticated && user?.role) {
    return <Navigate to={getRoleDashboardPath(user.role)} replace />;
  }

  return <Outlet />;
}

export default PublicRoute;
