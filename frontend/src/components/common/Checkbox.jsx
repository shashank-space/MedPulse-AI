function Checkbox({ label, checked, onChange, className = "", ...props }) {
  return (
    <label className={`inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300 ${className}`}>
      <input
        type="checkbox"
        checked={Boolean(checked)}
        onChange={onChange}
        className="h-4 w-4 rounded border-slate-300 accent-teal-600"
        {...props}
      />
      {label && <span>{label}</span>}
    </label>
  );
}

export default Checkbox;
