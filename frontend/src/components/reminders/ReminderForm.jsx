import { useState } from "react";
import Button from "../Button";

export default function ReminderForm({ onAdd }) {
  const [medicine, setMedicine] = useState("");
  const [time, setTime] = useState("09:00");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!medicine.trim()) return;
    onAdd?.({ id: `REM-${Date.now()}`, medicine: medicine.trim(), time });
    setMedicine("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-3">
      <input placeholder="Medicine name" value={medicine} onChange={(e) => setMedicine(e.target.value)} className="input-field flex-1" required />
      <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="input-field w-36" required />
      <Button type="submit">Add Reminder</Button>
    </form>
  );
}
