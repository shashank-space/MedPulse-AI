import { useState } from "react";
import Button from "../Button";

export default function StockForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit?.({ name: name.trim(), quantity: Number(quantity) || 0 });
    setName("");
    setQuantity("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-3">
      <input placeholder="Medicine name" value={name} onChange={(e) => setName(e.target.value)} className="input-field flex-1" required />
      <input type="number" min="0" placeholder="Qty" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="input-field w-28" required />
      <Button type="submit">Update Stock</Button>
    </form>
  );
}
