export default function PrescriptionPreview({ title, doctor, notes, fileName }) {
  return (
    <div className="surface-card space-y-2 p-5">
      <h3 className="font-display font-bold text-slate-900 dark:text-white">{title || "Prescription"}</h3>
      {doctor && <p className="text-xs text-teal-600">{doctor}</p>}
      {fileName && <p className="text-xs text-slate-400">Attachment: {fileName}</p>}
      {notes && <p className="text-sm text-slate-600 dark:text-slate-300">{notes}</p>}
    </div>
  );
}
