function Loader({ message = "Loading..." }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-3 py-8">
      <div className="relative h-11 w-11">
        <div className="absolute inset-0 rounded-full border-4 border-teal-100 dark:border-teal-950" />
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-teal-600 dark:border-t-teal-400" />
      </div>
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
        {message}
      </p>
    </div>
  );
}

export default Loader;
