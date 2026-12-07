import { Link } from "react-router-dom";
import { Compass, Home } from "lucide-react";

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <div className="surface-card max-w-md p-8 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300">
          <Compass size={32} />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
          Page Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link to="/" className="btn-primary mt-6">
          <Home size={16} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
