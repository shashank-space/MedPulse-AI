import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MailCheck } from "lucide-react";
import authService from "../../services/authService";

function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("Verifying your email...");

  useEffect(() => {
    const token = searchParams.get("token") || "demo-verify";
    authService
      .verifyEmail(token)
      .then((res) => setStatus(res?.message || "Email verified successfully!"))
      .catch(() => setStatus("Verification link could not be validated."));
  }, [searchParams]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <div className="surface-card w-full max-w-md p-8 text-center shadow-xl">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300">
          <MailCheck size={28} />
        </div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Email Verification
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{status}</p>
        <Link to="/login" className="btn-primary mt-6 w-full py-3">
          Proceed to Login
        </Link>
      </div>
    </div>
  );
}

export default VerifyEmail;
