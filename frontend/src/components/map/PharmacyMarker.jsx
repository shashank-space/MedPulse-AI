import { MapPin } from "lucide-react";

export default function PharmacyMarker({ name }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-teal-600 px-2.5 py-1 text-xs font-semibold text-white shadow">
      <MapPin size={12} /> {name}
    </span>
  );
}
