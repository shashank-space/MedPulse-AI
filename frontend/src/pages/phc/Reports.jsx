
import { useMemo, useState } from "react";
import {
  FileText,
  Download,
  Users,
  Package,
  AlertTriangle,
  TrendingUp,
  CalendarDays,
  Filter,
  Pill,
  ClipboardList,
} from "lucide-react";

const initialPatients = [
  { id: 1, name: "Rahul Sharma", registeredOn: "2026-10-12", status: "Active" },
  { id: 2, name: "Priya Verma", registeredOn: "2026-10-18", status: "Active" },
  { id: 3, name: "Amit Patel", registeredOn: "2026-09-25", status: "Active" },
  { id: 4, name: "Sneha Gupta", registeredOn: "2026-11-02", status: "Inactive" },
  { id: 5, name: "Vikram Singh", registeredOn: "2026-11-10", status: "Active" },
];

const initialMedicines = [
  { id: 1, name: "Paracetamol", category: "Pain Relief", quantity: 120, expiry: "2027-08-15" },
  { id: 2, name: "Amoxicillin", category: "Antibiotics", quantity: 12, expiry: "2027-04-20" },
  { id: 3, name: "Vitamin C", category: "Vitamins", quantity: 5, expiry: "2027-12-10" },
  { id: 4, name: "Cetirizine", category: "Allergy", quantity: 75, expiry: "2027-06-12" },
  { id: 5, name: "Ibuprofen", category: "Pain Relief", quantity: 0, expiry: "2027-09-18" },
  { id: 6, name: "Azithromycin", category: "Antibiotics", quantity: 42, expiry: "2027-03-25" },
];

const cardClass =
  "rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800";

export default function Reports() {
  const [dateFilter, setDateFilter] = useState("all");
  const [reportType, setReportType] = useState("all");

  const patients = useMemo(() => {
    try {
      const saved = localStorage.getItem("medpulse_phc_patients");
      return saved ? JSON.parse(saved) : initialPatients;
    } catch {
      return initialPatients;
    }
  }, []);

  const medicines = useMemo(() => {
    try {
      const saved = localStorage.getItem("medpulse_phc_inventory");
      return saved ? JSON.parse(saved) : initialMedicines;
    } catch {
      return initialMedicines;
    }
  }, []);

  const getDateLimit = () => {
    const today = new Date();

    if (dateFilter === "month") {
      return new Date(today.getFullYear(), today.getMonth(), 1);
    }

    if (dateFilter === "3months") {
      return new Date(today.getFullYear(), today.getMonth() - 2, 1);
    }

    if (dateFilter === "year") {
      return new Date(today.getFullYear(), 0, 1);
    }

    return null;
  };

  const filteredPatients = patients.filter((patient) => {
    if (dateFilter === "all") return true;

    const limit = getDateLimit();
    return new Date(`${patient.registeredOn}T00:00:00`) >= limit;
  });

  const stockStats = {
    total: medicines.length,
    available: medicines.filter((m) => m.quantity > 15).length,
    low: medicines.filter((m) => m.quantity > 0 && m.quantity <= 15).length,
    out: medicines.filter((m) => m.quantity === 0).length,
  };

  const stats = [
    {
      title: "Total Patients",
      value: patients.length,
      icon: Users,
      color: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300",
    },
    {
      title: "New Registrations",
      value: filteredPatients.length,
      icon: TrendingUp,
      color: "bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300",
    },
    {
      title: "Total Medicines",
      value: stockStats.total,
      icon: Package,
      color: "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-300",
    },
    {
      title: "Low / Out of Stock",
      value: stockStats.low + stockStats.out,
      icon: AlertTriangle,
      color: "bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300",
    },
  ];

  const exportCSV = () => {
    const rows = [
      ["PHC REPORT"],
      ["Generated On", new Date().toLocaleDateString("en-IN")],
      [],
      ["PATIENT REPORT"],
      ["Patient ID", "Patient Name", "Registration Date", "Status"],
      ...patients.map((p) => [
        p.patientId || p.id,
        p.name,
        p.registeredOn,
        p.status,
      ]),
      [],
      ["MEDICINE INVENTORY REPORT"],
      ["Medicine", "Category", "Quantity", "Stock Status", "Expiry Date"],
      ...medicines.map((m) => [
        m.name,
        m.category,
        m.quantity,
        m.quantity === 0
          ? "Out of Stock"
          : m.quantity <= 15
            ? "Low Stock"
            : "Available",
        m.expiry,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `MedPulse-PHC-Report-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const stockRows = [
    { label: "Available Stock", value: stockStats.available, color: "bg-green-500" },
    { label: "Low Stock", value: stockStats.low, color: "bg-orange-500" },
    { label: "Out of Stock", value: stockStats.out, color: "bg-red-500" },
  ];

  const stockTotal = stockStats.total || 1;

  return (
    <div className="space-y-7">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            PHC Reports
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Monitor patient registrations and medicine inventory performance.
          </p>
        </div>

        <button
          type="button"
          onClick={exportCSV}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Download size={18} />
          Export CSV
        </button>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div key={stat.title} className={cardClass}>
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {stat.title}
                </p>

                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>
              </div>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </section>

      {/* Filters */}
      <section className={cardClass}>
        <div className="mb-4 flex items-center gap-2">
          <Filter size={19} className="text-blue-600 dark:text-blue-400" />
          <h2 className="font-semibold text-gray-900 dark:text-white">
            Report Filters
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Registration Period
            </label>

            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none focus:border-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            >
              <option value="all">All Time</option>
              <option value="month">Current Month</option>
              <option value="3months">Last 3 Months</option>
              <option value="year">Current Year</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Report Type
            </label>

            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none focus:border-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            >
              <option value="all">All Reports</option>
              <option value="patients">Patient Report</option>
              <option value="inventory">Inventory Report</option>
            </select>
          </div>
        </div>
      </section>

      {/* Patient Report */}
      {(reportType === "all" || reportType === "patients") && (
        <section className={cardClass}>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">
                Patient Registration Report
              </h2>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Patient registration summary for the selected period.
              </p>
            </div>

            <Users size={22} className="text-blue-600 dark:text-blue-400" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-blue-50 p-4 dark:bg-blue-900/20">
              <p className="text-sm text-blue-600 dark:text-blue-300">
                Total Registered
              </p>
              <p className="mt-2 text-2xl font-bold text-blue-700 dark:text-blue-200">
                {filteredPatients.length}
              </p>
            </div>

            <div className="rounded-xl bg-green-50 p-4 dark:bg-green-900/20">
              <p className="text-sm text-green-600 dark:text-green-300">
                Active Patients
              </p>
              <p className="mt-2 text-2xl font-bold text-green-700 dark:text-green-200">
                {filteredPatients.filter((p) => p.status === "Active").length}
              </p>
            </div>

            <div className="rounded-xl bg-orange-50 p-4 dark:bg-orange-900/20">
              <p className="text-sm text-orange-600 dark:text-orange-300">
                Inactive Patients
              </p>
              <p className="mt-2 text-2xl font-bold text-orange-700 dark:text-orange-200">
                {filteredPatients.filter((p) => p.status === "Inactive").length}
              </p>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-500 dark:border-gray-700 dark:bg-gray-700/40 dark:text-gray-400">
                  <th className="px-4 py-3 font-semibold">Patient ID</th>
                  <th className="px-4 py-3 font-semibold">Patient Name</th>
                  <th className="px-4 py-3 font-semibold">Registration Date</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredPatients.map((patient) => (
                  <tr key={patient.id}>
                    <td className="px-4 py-3 font-medium text-blue-600 dark:text-blue-400">
                      {patient.patientId || patient.id}
                    </td>
                    <td className="px-4 py-3 text-gray-800 dark:text-white">
                      {patient.name}
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                      {patient.registeredOn}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          patient.status === "Active"
                            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                            : "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                        }`}
                      >
                        {patient.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredPatients.length === 0 && (
              <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
                No patient records found for this period.
              </p>
            )}
          </div>
        </section>
      )}

      {/* Inventory Report */}
      {(reportType === "all" || reportType === "inventory") && (
        <section className={cardClass}>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">
                Medicine Inventory Report
              </h2>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Current medicine stock distribution.
              </p>
            </div>

            <Pill size={22} className="text-blue-600 dark:text-blue-400" />
          </div>

          <div className="space-y-5">
            {stockRows.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {item.label}
                  </span>

                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    {item.value}
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{
                      width: `${(item.value / stockTotal) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-500 dark:border-gray-700 dark:bg-gray-700/40 dark:text-gray-400">
                  <th className="px-4 py-3 font-semibold">Medicine</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Quantity</th>
                  <th className="px-4 py-3 font-semibold">Stock Status</th>
                  <th className="px-4 py-3 font-semibold">Expiry Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {medicines.map((medicine) => {
                  const status =
                    medicine.quantity === 0
                      ? "Out of Stock"
                      : medicine.quantity <= 15
                        ? "Low Stock"
                        : "Available";

                  return (
                    <tr key={medicine.id}>
                      <td className="px-4 py-3 font-medium text-gray-800 dark:text-white">
                        {medicine.name}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                        {medicine.category}
                      </td>
                      <td className="px-4 py-3 text-gray-800 dark:text-white">
                        {medicine.quantity}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            status === "Available"
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                              : status === "Low Stock"
                                ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300"
                                : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                        {medicine.expiry || "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {medicines.length === 0 && (
            <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
              No medicine records found.
            </p>
          )}
        </section>
      )}

      {/* Footer Note */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-900/20">
        <ClipboardList
          size={20}
          className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
        />

        <div>
          <p className="text-sm font-semibold text-blue-800 dark:text-blue-200">
            Report Information
          </p>
          <p className="mt-1 text-xs leading-5 text-blue-700 dark:text-blue-300">
            These reports use the current frontend demonstration records saved
            in your browser. They are not yet connected to the backend database.
          </p>
        </div>
      </div>
    </div>
  );
}
