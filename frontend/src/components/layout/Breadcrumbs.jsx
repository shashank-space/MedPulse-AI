import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
      {items.map((item, idx) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          {idx > 0 && <ChevronRight size={13} className="text-slate-400" />}
          {item.to ? (
            <Link to={item.to} className="hover:text-teal-600 dark:hover:text-teal-400">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-slate-700 dark:text-slate-200">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export default Breadcrumbs;
