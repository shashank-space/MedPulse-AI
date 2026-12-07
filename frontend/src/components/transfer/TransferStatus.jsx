export default function TransferStatus({ status = "PENDING" }) {
  const normalized = String(status).toUpperCase();
  const cls =
    normalized === "COMPLETED"
      ? "bg-emerald-50 text-emerald-700"
      : normalized === "IN_TRANSIT"
      ? "bg-sky-50 text-sky-700"
      : "bg-amber-50 text-amber-700";
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>{normalized.replace("_", " ")}</span>;
}
