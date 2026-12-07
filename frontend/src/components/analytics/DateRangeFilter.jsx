function DateRangeFilter({ value = "30d", onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      className="input-field w-40"
      aria-label="Date range"
    >
      <option value="7d">Last 7 days</option>
      <option value="30d">Last 30 days</option>
      <option value="90d">Last 90 days</option>
      <option value="1y">Last 12 months</option>
    </select>
  );
}

export default DateRangeFilter;
