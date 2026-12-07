export default function SuggestedPharmacies({ pharmacies = [] }) {
  return (
    <div className="space-y-2">
      {pharmacies.map((p, idx) => (
        <div key={idx} className="surface-card flex items-center justify-between p-3 text-sm">
          <span className="font-semibold text-slate-800 dark:text-white">{p.name}</span>
          {p.distance && <span className="text-xs text-teal-600">{p.distance}</span>}
        </div>
      ))}
    </div>
  );
}
