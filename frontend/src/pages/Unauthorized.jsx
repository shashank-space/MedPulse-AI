import { Link } from "react-router-dom";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import useAuth from "../hooks/useAuth";
import { getRoleDashboardPath } from "../utils/permissions";

function Unauthorized() {
  const { user } = useAuth();
  const backPath = user?.role ? getRoleDashboardPath(user.role) : "/";

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <div className="surface-card max-w-md p-8 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400">
          <ShieldAlert size={32} />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-rose-600 dark:text-rose-400">
          Access Restricted
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
          Unauthorized Access
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Your current account role does not have permission to view this section.
        </p>
        <Link to={backPath} className="btn-primary mt-6">
          <ArrowLeft size={16} />
          Return to My Workspace
        </Link>
      </div>
    </div>
  );
}

export default Unauthorized;
