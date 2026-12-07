import { Download, FileText } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import { downloadCsv } from "../../utils/helpers";
import {
  getAdminInventory,
  getAdminPharmacies,
  getAdminShortages,
  getAdminUsers,
} from "./adminData";

export default function AdminReports() {
  const reports = [
    {
      title: "Network Users Audit",
      description: "Complete directory of registered accounts, roles, and statuses.",
      filename: "medpulse-users-report.csv",
      getData: getAdminUsers,
    },
    {
      title: "Pharmacy Verification & SKU Summary",
      description: "License verification states, SKU counts, and low-stock indicators.",
      filename: "medpulse-pharmacies-report.csv",
      getData: getAdminPharmacies,
    },
    {
      title: "Global Inventory Snapshot",
      description: "Current unit counts across all monitored pharmacies and PHCs.",
      filename: "medpulse-inventory-report.csv",
      getData: getAdminInventory,
    },
    {
      title: "Critical Shortages Log",
      description: "Open and resolved shortage alerts with recommended replenishment.",
      filename: "medpulse-shortages-report.csv",
      getData: getAdminShortages,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Compliance & Exports"
        title="Platform Reports"
        description="Download structured CSV reports for auditing, supply planning, and governance."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {reports.map((rep) => (
          <div key={rep.title} className="surface-card flex flex-col justify-between p-6">
            <div className="flex items-start gap-3.5">
              <div className="rounded-2xl bg-teal-50 p-3 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300">
                <FileText size={22} />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {rep.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {rep.description}
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => downloadCsv(rep.getData(), rep.filename)}
                className="btn-primary text-xs"
              >
                <Download size={15} /> Download CSV
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
