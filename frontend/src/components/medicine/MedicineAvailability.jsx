export default function MedicineAvailability({ stock = 0 }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${stock > 0 ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
      {stock > 0 ? `In Stock (${stock})` : "Out of Stock"}
    </span>
  );
}
