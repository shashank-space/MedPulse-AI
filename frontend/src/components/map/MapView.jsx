export default function MapView({ children, className = "" }) {
  return (
    <div className={`surface-card overflow-hidden ${className}`}>
      {children || <div className="p-8 text-center text-sm text-slate-500">Interactive map container</div>}
    </div>
  );
}
