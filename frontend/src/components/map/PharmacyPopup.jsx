export default function PharmacyPopup({ name, address, distance }) {
  return (
    <div className="space-y-1 text-xs">
      <p className="font-bold text-slate-900">{name}</p>
      {address && <p className="text-slate-600">{address}</p>}
      {distance != null && <p className="font-semibold text-teal-600">{distance.toFixed(1)} km away</p>}
    </div>
  );
}
