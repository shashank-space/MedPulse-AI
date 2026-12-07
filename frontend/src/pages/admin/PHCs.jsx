import { Building2, Users } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import { getAdminPhcs } from "./adminData";

export default function AdminPHCs() {
  const phcs = getAdminPhcs();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Public Health Network"
        title="Primary Health Centres (PHCs)"
        description="Monitor regional PHC staffing, patient load, and medicine stock health."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {phcs.map((phc) => (
          <div key={phc.id} className="surface-card p-6">
            <div className="flex items-start justify-between">
              <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300">
                <Building2 size={22} />
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                  phc.status === "OPERATIONAL"
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                    : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                }`}
              >
                {phc.status.replace("_", " ")}
              </span>
            </div>

            <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
              {phc.name}
            </h3>
            <p className="text-xs text-slate-500">District: {phc.district}</p>

            <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800/60">
              <div>
                <p className="text-[10px] font-semibold uppercase text-slate-400">Staff</p>
                <p className="mt-0.5 font-display font-bold text-slate-900 dark:text-white">
                  {phc.staff}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase text-slate-400">Patients</p>
                <p className="mt-0.5 font-display font-bold text-slate-900 dark:text-white">
                  {phc.activePatients}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase text-slate-400">Stock</p>
                <p className="mt-0.5 font-display font-bold text-teal-600 dark:text-teal-400">
                  {phc.stockHealth}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
              <Users size={14} /> Connected to District Supply Chain
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
