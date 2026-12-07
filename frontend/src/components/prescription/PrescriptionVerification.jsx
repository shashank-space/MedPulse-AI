import { ShieldCheck } from "lucide-react";

export default function PrescriptionVerification({ verified = false }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${verified ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
      <ShieldCheck size={14} />
      {verified ? "Verified Prescription" : "Pending Verification"}
    </span>
  );
}
