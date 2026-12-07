import StockBadge from "./StockBadge";

export default function InventoryCard({ name, category, quantity, expiry }) {
  return (
    <div className="surface-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-display font-bold text-slate-900 dark:text-white">{name}</h3>
          <p className="text-xs text-slate-500">{category}</p>
        </div>
        <StockBadge quantity={quantity} />
      </div>
      <div className="mt-4 flex justify-between text-xs text-slate-500">
        <span>Qty: {quantity} units</span>
        {expiry && <span>Exp: {expiry}</span>}
      </div>
    </div>
  );
}
