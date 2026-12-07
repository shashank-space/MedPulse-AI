import { Link } from "react-router-dom";

function MobileMenu({ links = [], isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 md:hidden">
      <div className="flex flex-col gap-2">
        {links.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={onClose}
            className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MobileMenu;
