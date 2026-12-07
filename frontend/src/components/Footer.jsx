import { Link } from "react-router-dom";
import { HeartPulse } from "lucide-react";
import useLanguage from "../hooks/useLanguage";

function Footer({ compact = false }) {
  const { t } = useLanguage();

  if (compact) {
    return (
      <footer className="border-t border-slate-200/80 bg-white/80 px-6 py-4 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 sm:flex-row">
          <p>{t("copyright")}</p>
          <div className="flex items-center gap-4">
            <Link to="/faq" className="hover:text-teal-600 dark:hover:text-teal-400">
              {t("faq")}
            </Link>
            <Link to="/privacy" className="hover:text-teal-600 dark:hover:text-teal-400">
              {t("privacyPolicy")}
            </Link>
            <Link to="/contact" className="hover:text-teal-600 dark:hover:text-teal-400">
              {t("contactSupport")}
            </Link>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-4 md:px-10">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 text-white shadow-sm">
              <HeartPulse size={20} />
            </div>
            <span className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {t("appName")}
            </span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
            {t("footerDescription")}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            {t("platform")}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
            <li>
              <Link to="/about" className="hover:text-teal-600 dark:hover:text-teal-400">
                {t("about")}
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-teal-600 dark:hover:text-teal-400">
                {t("services")}
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-teal-600 dark:hover:text-teal-400">
                {t("faq")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            {t("legalSupport")}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
            <li>
              <Link to="/contact" className="hover:text-teal-600 dark:hover:text-teal-400">
                {t("contactSupport")}
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-teal-600 dark:hover:text-teal-400">
                {t("privacyPolicy")}
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-teal-600 dark:hover:text-teal-400">
                {t("portalLogin")}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-100 px-6 py-5 text-center text-xs text-slate-400 dark:border-slate-900">
        {t("copyright")}
      </div>
    </footer>
  );
}

export default Footer;
