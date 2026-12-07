import { Globe } from "lucide-react";
import useLanguage from "../../hooks/useLanguage";

function LanguageSwitcher({ className = "" }) {
  const { language, changeLanguage } = useLanguage();

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <Globe
        size={15}
        className="pointer-events-none absolute left-2.5 text-slate-400"
      />
      <select
        value={language}
        onChange={(event) => changeLanguage(event.target.value)}
        aria-label="Select language"
        className="cursor-pointer rounded-xl border border-slate-200/80 bg-white py-2 pl-8 pr-3 text-xs font-semibold text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
      >
        <option value="en">EN</option>
        <option value="hi">हिन्दी</option>
        <option value="ta">தமிழ்</option>
      </select>
    </div>
  );
}

export default LanguageSwitcher;
