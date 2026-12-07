export default function TranslationStatus({ status = "Ready" }) {
  return <span className="text-xs font-medium text-slate-500">{status}</span>;
}
