import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Lock, CheckCircle2 } from "lucide-react";
import authService from "../../services/authService";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "demo-token";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    await authService.resetPassword({ token, password });
    setDone(true);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <div className="surface-card w-full max-w-md p-8 shadow-xl">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300">
          <Lock size={24} />
        </div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Choose New Password
        </h1>
        {done ? (
          <div className="mt-5 space-y-4">
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
              <CheckCircle2 size={18} />
              Password updated successfully.
            </div>
            <Link to="/login" className="btn-primary w-full py-3">
              Continue to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="New password"
              className="input-field py-3"
              required
            />
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Confirm new password"
              className="input-field py-3"
              required
            />
            {error && <p className="text-sm text-rose-600">{error}</p>}
            <button type="submit" className="btn-primary w-full py-3">
              Update Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ResetPassword;
