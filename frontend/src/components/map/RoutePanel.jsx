import { Navigation } from "lucide-react";

export default function RoutePanel({ origin, destination, distanceKm }) {
  return (
    <div className="surface-card flex items-center justify-between gap-3 p-4 text-sm">
      <div className="flex items-center gap-2.5">
        <Navigation size={17} className="text-teal-600" />
        <span>{origin || "Current Location"} → {destination || "Destination"}</span>
      </div>
      {distanceKm != null && <span className="font-semibold text-teal-600">{distanceKm} km</span>}
    </div>
  );
}
