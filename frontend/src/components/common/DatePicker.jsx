function DatePicker({ label, value, onChange, className = "", ...props }) {
  return (
    <div className={className}>
      {label && (
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {label}
        </label>
      )}
      <input
        type="date"
        value={value}
        onChange={onChange}
        className="input-field"
        {...props}
      />
    </div>
  );
}

export default DatePicker;
