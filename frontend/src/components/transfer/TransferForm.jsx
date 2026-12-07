import { useState } from "react";
import Button from "../Button";

export default function TransferForm({ onSubmit }) {
  const [medicine, setMedicine] = useState("");
  const [destination, setDestination] = useState("");
  const [quantity, setQuantity] = useState("50");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!medicine.trim() || !destination.trim()) return;
    onSubmit?.({ medicine: medicine.trim(), destination: destination.trim(), quantity: Number(quantity) || 1 });
    setMedicine("");
    setDestination("");
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-4">
      <input placeholder="Medicine" value={medicine} onChange={(e) => setMedicine(e.target.value)} className="input-field" required />
      <input placeholder="Destination" value={destination} onChange={(e) => setDestination(e.target.value)} className="input-field" required />
      <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="input-field" required />
      <Button type="submit">Create Transfer</Button>
    </form>
  );
}
