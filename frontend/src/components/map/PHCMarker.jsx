import { Building2 } from "lucide-react";

export default function PHCMarker({ name }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white shadow">
      <Building2 size={12} /> {name}
    </span>
  );
}
