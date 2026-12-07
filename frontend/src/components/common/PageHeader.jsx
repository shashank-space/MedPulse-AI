function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  badge,
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-slate-200/80 pb-5 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {eyebrow && (
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              {eyebrow}
            </span>
          )}
          {badge}
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
            {description}
          </p>
        )}
      </div>

      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}

export default PageHeader;
