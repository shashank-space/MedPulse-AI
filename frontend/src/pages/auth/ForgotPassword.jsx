import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Home, KeyRound } from "lucide-react";
import authService from "../../services/authService";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const res = await authService.forgotPassword(email);
      setMessage(
        res?.message || "Password reset instructions have been prepared."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <div className="surface-card w-full max-w-md p-8 shadow-xl">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300">
          <KeyRound size={24} />
        </div>

        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Reset Password
        </h1>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Enter your registered email address to receive reset instructions.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email address"
            required
            className="input-field py-3"
          />

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {message && (
          <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
            {message}
          </p>
        )}

        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
          <Link
            to="/login"
            className="flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700 dark:text-teal-400"
          >
            <ArrowLeft size={16} />
            Back to Login
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700 dark:text-teal-400"
          >
            <Home size={16} />
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
