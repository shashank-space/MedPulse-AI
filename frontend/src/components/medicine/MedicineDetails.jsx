export default function MedicineDetails({ medicine }) {
  if (!medicine) return null;
  return (
    <div className="surface-card p-5">
      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{medicine.name}</h3>
      <p className="mt-1 text-sm text-slate-500">{medicine.description}</p>
    </div>
  );
}
